import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { verifyInventory } from "./policy";

// Deliberately restricted to disposable local fixtures. Hosted credentials and
// production data require a separately reviewed adapter and authorization.
export interface LocalFixtureConnection {
  bin: string;
  port: number;
  database: string;
  user: string;
  password: string;
}

function run(
  exe: string,
  args: string[],
  env: NodeJS.ProcessEnv,
  input?: Buffer,
): Buffer {
  const result = spawnSync(exe, args, {
    env,
    input,
    maxBuffer: 64 * 1024 * 1024,
    timeout: 60_000,
    windowsHide: true,
  });
  if (result.error || result.status !== 0)
    throw new Error("Local PostgreSQL command failed");
  return result.stdout;
}

export function createLocalPostgresSource(config: LocalFixtureConnection) {
  if (
    !Number.isInteger(config.port) ||
    config.port < 1 ||
    config.port > 65535 ||
    !/^[a-z][a-z0-9_]{0,62}$/.test(config.database) ||
    !/^[a-z][a-z0-9_]{0,62}$/.test(config.user) ||
    !config.password
  )
    throw new Error("Invalid local fixture configuration");
  const env: NodeJS.ProcessEnv = { NODE_ENV: process.env.NODE_ENV };
  for (const [key, value] of Object.entries(process.env))
    if (!key.toUpperCase().startsWith("PG")) env[key] = value;
  Object.assign(env, {
    PGHOST: "127.0.0.1",
    PGPORT: String(config.port),
    PGDATABASE: config.database,
    PGUSER: config.user,
    PGPASSWORD: config.password,
    PGCONNECT_TIMEOUT: "5",
    PGSSLMODE: "disable",
  });
  const exe = (name: string) =>
    join(config.bin, process.platform === "win32" ? `${name}.exe` : name);
  for (const name of ["psql", "pg_dump", "pg_restore"]) {
    const version = run(exe(name), ["--version"], env).toString();
    if (!/\b17(?:\.|\b)/.test(version))
      throw new Error("PostgreSQL 17 client required");
  }
  const query = (sql: string) =>
    run(
      exe("psql"),
      ["-X", "-A", "-t", "-q", "-v", "ON_ERROR_STOP=1", "-c", sql],
      env,
    )
      .toString("utf8")
      .trim();
  return {
    async tables(): Promise<string[]> {
      const server = Number(query("SHOW server_version_num"));
      if (!Number.isInteger(server) || Math.floor(server / 10000) !== 17)
        throw new Error("PostgreSQL 17 server required");
      const rows = query(
        "SELECT n.nspname || '.' || c.relname FROM pg_catalog.pg_class c JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace WHERE n.nspname = 'public' AND c.relkind IN ('r','p','f') ORDER BY 1",
      );
      const tables = rows ? rows.split(/\r?\n/) : [];
      verifyInventory(tables);
      return tables;
    },
    async migration(): Promise<string> {
      const revisions = query(
        "SELECT version FROM supabase_migrations.schema_migrations ORDER BY version",
      ).split(/\r?\n/);
      if (revisions.length !== 1 || revisions[0] !== "20261230120344")
        throw new Error("Migration mismatch");
      return revisions[0];
    },
    async archive(): Promise<Buffer> {
      const archive = run(
        exe("pg_dump"),
        [
          "--format=custom",
          "--data-only",
          "--no-owner",
          "--no-privileges",
          "--table=public.profiles",
        ],
        env,
      );
      const listing = run(exe("pg_restore"), ["--list"], env, archive).toString(
        "utf8",
      );
      const entries = listing
        .split(/\r?\n/)
        .filter((line) => /^\d+;/.test(line));
      if (
        entries.length !== 1 ||
        !/^\d+; \d+ \d+ TABLE DATA public profiles /.test(entries[0])
      )
        throw new Error("Unexpected archive contents");
      return archive;
    },
  };
}
