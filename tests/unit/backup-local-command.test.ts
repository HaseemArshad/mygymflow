import { spawnSync } from "node:child_process";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import {
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, it } from "vitest";
import { encryptArchive } from "../../scripts/backup/envelope";

const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0))
    rmSync(root, { recursive: true, force: true });
});
function fixture() {
  const root = mkdtempSync(join(tmpdir(), "mgf-local-test-"));
  roots.push(root);
  const key = randomBytes(32);
  const env = {
    ...process.env,
    MGF_BACKUP_DIR: root,
    MGF_BACKUP_KEY: key.toString("base64"),
    MGF_BACKUP_TARGET: "synthetic",
  };
  const run = (...args: string[]) =>
    spawnSync(process.execPath, ["scripts/backup/local.ts", ...args], {
      cwd: process.cwd(),
      env,
      encoding: "utf8",
    });
  const point = (date: Date, kind: "weekly" | "migration" = "weekly") => {
    const id = randomUUID();
    const archive = Buffer.from("synthetic archive");
    const payload = {
      format: 1,
      id,
      target: "synthetic",
      snapshot: date.toISOString(),
      migration: "20261230120344",
      tables: ["public.profiles"],
      owners: [],
      kind,
      digest: createHash("sha256").update(archive).digest("hex"),
      archive: archive.toString("base64"),
    };
    const name = `${id}.mgf`;
    writeFileSync(
      join(root, name),
      encryptArchive(Buffer.from(JSON.stringify(payload)), key),
    );
    return name;
  };
  return { root, env, run, point };
}
it("verifies and rejects modified ciphertext, wrong keys and mismatched targets", () => {
  const { root, env, run, point } = fixture();
  const name = point(new Date());
  const key = env.MGF_BACKUP_KEY;
  expect(run("verify", name).status).toBe(0);
  env.MGF_BACKUP_KEY = randomBytes(32).toString("base64");
  expect(run("verify", name).status).not.toBe(0);
  env.MGF_BACKUP_KEY = "";
  expect(run("status").status).not.toBe(0);
  env.MGF_BACKUP_KEY = key;
  env.MGF_BACKUP_TARGET = "other";
  expect(run("verify", name).status).not.toBe(0);
  env.MGF_BACKUP_TARGET = "synthetic";
  const bytes = readFileSync(join(root, name));
  bytes[bytes.length - 1] ^= 1;
  writeFileSync(join(root, name), bytes);
  expect(run("verify", name).status).not.toBe(0);
});
it("retains eight weeks, preserves migration points and refuses uncertain inventory", () => {
  const { root, run, point } = fixture();
  const now = Date.now();
  const names = Array.from({ length: 9 }, (_, i) =>
    point(new Date(now - i * 7 * 86400000)),
  );
  const migration = point(new Date(now - 9 * 7 * 86400000), "migration");
  writeFileSync(join(root, "interrupted.partial"), "partial");
  expect(run("retention", "--apply").status).not.toBe(0);
  expect(readdirSync(root)).toContain(names[8]);
  rmSync(join(root, "interrupted.partial"));
  expect(run("retention", "--apply").status).toBe(0);
  expect(readdirSync(root)).not.toContain(names[8]);
  expect(readdirSync(root)).toContain(migration);
});
it("refuses simultaneous execution without deleting an existing lock", () => {
  const { root, run } = fixture();
  writeFileSync(join(root, ".mygymflow.lock"), "busy");
  expect(run("status").status).not.toBe(0);
  expect(readFileSync(join(root, ".mygymflow.lock"), "utf8")).toBe("busy");
});
