import { spawn, spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import {
  mkdir,
  open,
  realpath,
  readFile,
  readdir,
  rename,
  unlink,
  writeFile,
} from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import { decryptArchive, encryptArchive } from "./envelope.ts";
import {
  backupDue,
  hostedBackupTarget,
  retentionCandidates,
  verifyHostedConnection,
  verifyInventory,
} from "./policy.ts";

const revision = "20261230120344";
const metadata = z
  .object({
    format: z.literal(1),
    id: z.uuid(),
    target: z.string().min(1).max(512),
    snapshot: z.iso.datetime(),
    migration: z.literal(revision),
    tables: z.array(z.string()),
    owners: z.array(z.uuid()),
    kind: z.enum(["weekly", "migration"]),
    digest: z.string().regex(/^[a-f0-9]{64}$/),
    archive: z.base64(),
  })
  .strict();
type Payload = z.infer<typeof metadata>;
const hash = (buffer: Buffer) =>
  createHash("sha256").update(buffer).digest("hex");
const bin = process.env.MGF_PG_BIN ?? "";
const directory = process.env.MGF_BACKUP_DIR ?? "";
const target = process.env.MGF_BACKUP_TARGET ?? "";
const key = Buffer.from(process.env.MGF_BACKUP_KEY ?? "", "base64");
const command = process.argv[2];
if (
  !isAbsolute(directory) ||
  resolve(directory)
    .toLowerCase()
    .startsWith(resolve(process.cwd()).toLowerCase() + "\\") ||
  resolve(directory).toLowerCase() === resolve(process.cwd()).toLowerCase() ||
  key.length !== 32 ||
  !/^[a-z0-9][a-z0-9._|:-]{0,511}$/i.test(target)
)
  throw new Error(
    "Configure an absolute backup directory outside the repository and a 32-byte key",
  );
const executable = (name: string) =>
  join(bin, process.platform === "win32" ? `${name}.exe` : name);
function run(
  name: string,
  args: string[],
  env: NodeJS.ProcessEnv,
  input?: Buffer,
): Buffer {
  const result = spawnSync(executable(name), args, {
    env,
    input,
    timeout: 120_000,
    maxBuffer: 128 * 1024 * 1024,
    windowsHide: true,
  });
  if (result.error || result.status !== 0)
    throw new Error(
      `${name} failed; check private configuration and connectivity`,
    );
  return result.stdout;
}
function pgEnvironment(): NodeJS.ProcessEnv {
  if (!isAbsolute(bin))
    throw new Error("Configure an absolute PostgreSQL client directory");
  const host = process.env.MGF_PG_HOST ?? "";
  const local = host === "127.0.0.1" && process.env.MGF_SYNTHETIC === "1";
  if (
    !local &&
    (!/^[a-z0-9][a-z0-9.-]*[a-z0-9]$/i.test(host) ||
      !isAbsolute(process.env.MGF_PG_CA ?? ""))
  )
    throw new Error(
      "Hosted connections require a hostname and trusted CA file",
    );
  if (
    !process.env.MGF_PG_USER ||
    !process.env.MGF_PG_PASSWORD ||
    !process.env.MGF_PG_DATABASE ||
    !/^\d{1,5}$/.test(process.env.MGF_PG_PORT ?? "")
  )
    throw new Error("Incomplete database configuration");
  if (
    !local &&
    target !==
      hostedBackupTarget(
        host,
        process.env.MGF_PG_USER,
        process.env.MGF_PG_DATABASE,
      )
  )
    throw new Error(
      "Backup target must match the configured host, user and database",
    );
  const env: NodeJS.ProcessEnv = { NODE_ENV: process.env.NODE_ENV };
  for (const [name, value] of Object.entries(process.env))
    if (
      !name.toUpperCase().startsWith("PG") &&
      !name.toUpperCase().startsWith("MGF_")
    )
      env[name] = value;
  Object.assign(env, {
    PGHOST: host,
    PGPORT: process.env.MGF_PG_PORT,
    PGUSER: process.env.MGF_PG_USER,
    PGPASSWORD: process.env.MGF_PG_PASSWORD,
    PGDATABASE: process.env.MGF_PG_DATABASE,
    PGCONNECT_TIMEOUT: "5",
    PGSSLMODE: local ? "disable" : "verify-full",
    PGSSLROOTCERT: local ? undefined : process.env.MGF_PG_CA,
  });
  for (const name of ["psql", "pg_dump", "pg_restore"])
    if (!/\b17(?:\.|\b)/.test(run(name, ["--version"], env).toString()))
      throw new Error("PostgreSQL 17 clients required");
  return env;
}
function decode(bytes: Buffer, filename: string): Payload {
  const result = metadata.parse(
    JSON.parse(decryptArchive(bytes, key).toString("utf8")),
  );
  if (filename !== `${result.id}.mgf`)
    throw new Error("Archive identity mismatch");
  if (result.target !== target) throw new Error("Backup target mismatch");
  verifyInventory(result.tables);
  const archive = Buffer.from(result.archive, "base64");
  if (!archive.length || hash(archive) !== result.digest)
    throw new Error("Archive integrity failure");
  return result;
}
async function inventory(): Promise<Payload[]> {
  await mkdir(directory, { recursive: true });
  const entries = await readdir(directory);
  if (entries.some((name) => name.endsWith(".partial")))
    throw new Error("Incomplete backup requires review");
  const files = entries.filter((name) => name.endsWith(".mgf"));
  return Promise.all(
    files.map(async (name) =>
      decode(await readFile(join(directory, name)), name),
    ),
  );
}
async function create(kind: "weekly" | "migration") {
  const env = pgEnvironment();
  const snapshotStarted = new Date().toISOString();
  const child = spawn(
    executable("psql"),
    ["-X", "-A", "-t", "-q", "-v", "ON_ERROR_STOP=1"],
    { env, stdio: ["pipe", "pipe", "ignore"], windowsHide: true },
  );
  let output = "";
  const snapshot = await new Promise<{
    snapshot: string;
    server: number;
    tables: string[];
    owners: string[];
    revisions: string[];
  }>((accept, reject) => {
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error("Snapshot timed out"));
    }, 15000);
    child.on("error", () => {
      clearTimeout(timer);
      reject(new Error("Snapshot connection failed"));
    });
    child.on("exit", () => {
      clearTimeout(timer);
      reject(new Error("Snapshot connection closed"));
    });
    child.stdout.on("data", (chunk: Buffer) => {
      output += chunk.toString();
      if (output.length > 65536) {
        clearTimeout(timer);
        child.kill();
        reject(new Error("Invalid snapshot response"));
      }
      const newline = output.indexOf("\n");
      if (newline >= 0) {
        clearTimeout(timer);
        try {
          accept(JSON.parse(output.slice(0, newline)));
        } catch {
          reject(new Error("Invalid snapshot response"));
        }
      }
    });
    child.stdin.write(
      "BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY; SELECT json_build_object('snapshot', pg_export_snapshot(), 'server', current_setting('server_version_num')::int, 'tables', (SELECT coalesce(json_agg(n.nspname || '.' || c.relname ORDER BY n.nspname, c.relname), '[]'::json) FROM pg_catalog.pg_class c JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace WHERE n.nspname = 'public' AND c.relkind IN ('r','p','f')), 'owners', (SELECT coalesce(json_agg(id::text ORDER BY id), '[]'::json) FROM public.profiles), 'revisions', (SELECT coalesce(json_agg(version ORDER BY version), '[]'::json) FROM supabase_migrations.schema_migrations));\n",
    );
  }).catch((error: unknown) => {
    child.kill();
    throw error;
  });
  try {
    if (
      !/^[0-9A-Fa-f-]+$/.test(snapshot.snapshot) ||
      Math.floor(snapshot.server / 10000) !== 17 ||
      JSON.stringify(snapshot.revisions) !== JSON.stringify([revision])
    )
      throw new Error("Server version or migration mismatch");
    verifyInventory(snapshot.tables);
    const archive = run(
      "pg_dump",
      [
        "--snapshot",
        snapshot.snapshot,
        "--format=custom",
        "--data-only",
        "--no-owner",
        "--no-privileges",
        "--schema=public",
      ],
      env,
    );
    const list = run("pg_restore", ["--list"], env, archive).toString();
    const entries = list.split(/\r?\n/).filter((line) => /^\d+;/.test(line));
    if (
      entries.length !== 1 ||
      !/^\d+; \d+ \d+ TABLE DATA public profiles /.test(entries[0])
    )
      throw new Error("Unexpected archive contents");
    const payload: Payload = {
      format: 1,
      id: randomUUID(),
      target,
      snapshot: snapshotStarted,
      migration: revision,
      tables: snapshot.tables,
      owners: snapshot.owners,
      kind,
      digest: hash(archive),
      archive: archive.toString("base64"),
    };
    const encrypted = encryptArchive(Buffer.from(JSON.stringify(payload)), key);
    const name = `${payload.id}.mgf`;
    await mkdir(directory, { recursive: true });
    const temporary = join(directory, `${payload.id}.partial`);
    try {
      await writeFile(temporary, encrypted, { flag: "wx" });
      decode(await readFile(temporary), name);
      await rename(temporary, join(directory, name));
    } finally {
      await unlink(temporary).catch(() => {});
    }
    console.log(`Created and locally verified ${name}`);
  } finally {
    child.stdin.end("ROLLBACK;\n\\q\n");
    child.kill();
  }
}
async function main() {
  await mkdir(directory, { recursive: true });
  const repository = await realpath(
    resolve(dirname(fileURLToPath(import.meta.url)), "../.."),
  );
  const actualDirectory = await realpath(directory);
  const fromRepository = relative(repository, actualDirectory);
  if (
    !fromRepository ||
    (!fromRepository.startsWith("..") && !isAbsolute(fromRepository))
  )
    throw new Error("Backup directory must be outside the repository");
  const lockPath = join(actualDirectory, ".mygymflow.lock");
  const lock = await open(lockPath, "wx");
  try {
    await dispatch();
  } finally {
    await lock.close();
    await unlink(lockPath);
  }
}
async function dispatch() {
  if (command === "check-connection") {
    const env = pgEnvironment();
    if (env.PGSSLMODE !== "verify-full")
      throw new Error("A hosted TLS-verified connection is required");
    const result = run(
      "psql",
      [
        "-X",
        "-A",
        "-t",
        "-q",
        "-v",
        "ON_ERROR_STOP=1",
        "-c",
        "SELECT current_user, current_database(), current_setting('server_version_num'), current_setting('default_transaction_read_only')",
      ],
      env,
    )
      .toString("utf8")
      .trim();
    const connection = run("psql", ["-X", "-c", "\\conninfo"], env).toString(
      "utf8",
    );
    verifyHostedConnection(
      result,
      connection,
      process.env.MGF_PG_USER!,
      process.env.MGF_PG_DATABASE!,
    );
    console.log(
      "TLS certificate and hostname verified; expected backup role, database and read-only default confirmed.",
    );
    return;
  }
  if (command === "create" || command === "pre-migration") {
    await create(command === "create" ? "weekly" : "migration");
    return;
  }
  if (command === "verify") {
    const id = process.argv[3] ?? "";
    if (!/^[0-9a-f-]{36}\.mgf$/.test(id))
      throw new Error("Provide a backup filename");
    const point = decode(await readFile(join(directory, id)), id);
    console.log(`Verified ${point.id} (${point.snapshot}, ${point.kind})`);
    return;
  }
  if (command === "restore-synthetic") {
    if (
      process.env.MGF_SYNTHETIC !== "1" ||
      process.env.MGF_PG_HOST !== "127.0.0.1"
    )
      throw new Error("Synthetic loopback target required");
    const id = process.argv[3] ?? "";
    if (!/^[0-9a-f-]{36}\.mgf$/.test(id))
      throw new Error("Provide a backup filename");
    const point = decode(await readFile(join(directory, id)), id);
    const attested = process.env.MGF_VERIFIED_OWNER_IDS;
    if (!attested)
      throw new Error("An independently verified identity mapping is required");
    const verifiedOwners =
      attested === "none" ? [] : attested.split(",").sort();
    if (
      JSON.stringify(verifiedOwners) !==
      JSON.stringify([...point.owners].sort())
    )
      throw new Error("Verified identity mapping does not match the archive");
    const env = pgEnvironment();
    const sql = (query: string) =>
      run(
        "psql",
        ["-X", "-A", "-t", "-q", "-v", "ON_ERROR_STOP=1", "-c", query],
        env,
      )
        .toString("utf8")
        .trim();
    if (
      sql("SELECT count(*) FROM public.profiles") !== "0" ||
      sql(
        "SELECT string_agg(version, ',' ORDER BY version) FROM supabase_migrations.schema_migrations",
      ) !== revision
    )
      throw new Error("Restore target is not empty or migration-compatible");
    const ownerList = point.owners.map((owner) => `'${owner}'::uuid`).join(",");
    if (
      ownerList &&
      Number(
        sql(`SELECT count(*) FROM auth.users WHERE id IN (${ownerList})`),
      ) !== point.owners.length
    )
      throw new Error("Missing owner identities");
    run(
      "pg_restore",
      [
        "--dbname",
        process.env.MGF_PG_DATABASE!,
        "--data-only",
        "--single-transaction",
        "--exit-on-error",
        "--no-owner",
        "--no-privileges",
      ],
      env,
      Buffer.from(point.archive, "base64"),
    );
    console.log(
      "Synthetic archive restored; independently verify each identity and authorization policy.",
    );
    return;
  }
  const points = await inventory();
  const mapped = points.map((p) => ({
    id: p.id,
    snapshot: p.snapshot,
    migration: p.kind === "migration",
    verified: true,
  }));
  if (command === "status" || command === "due") {
    console.log(
      JSON.stringify({
        count: points.length,
        due: backupDue(mapped, new Date()),
        latest:
          points
            .map((p) => p.snapshot)
            .sort()
            .at(-1) ?? null,
      }),
    );
    return;
  }
  if (command === "retention") {
    const candidates = retentionCandidates(mapped, new Date(), true);
    if (process.argv[3] === "--apply") {
      for (const id of candidates) await unlink(join(directory, `${id}.mgf`));
    } else if (process.argv[3]) throw new Error("Unexpected retention option");
    console.log(
      JSON.stringify({
        candidates: candidates.map((id) => `${id}.mgf`),
        deleted: process.argv[3] === "--apply",
      }),
    );
    return;
  }
  throw new Error(
    "Use create, pre-migration, verify, status, due, or retention",
  );
}
main().catch(() => {
  console.error(
    "Backup operation failed; no backup should be assumed valid. Check configuration, permissions, scope and local inventory.",
  );
  process.exitCode = 1;
});
