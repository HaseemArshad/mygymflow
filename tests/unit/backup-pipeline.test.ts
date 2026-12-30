import { createHash, randomBytes, randomUUID } from "node:crypto";
import { expect, it, vi } from "vitest";
import {
  syntheticBackup,
  syntheticRestore,
  type SyntheticStorage,
} from "../../scripts/backup/synthetic-pipeline";

function fixture() {
  const files = new Map<string, Buffer>();
  const storage: SyntheticStorage = {
    async put(name, bytes) {
      files.set(name, Buffer.from(bytes));
    },
    async get(name) {
      const data = files.get(name);
      if (!data) throw new Error("Missing remote object");
      return Buffer.from(data);
    },
  };
  return {
    files,
    storage,
    source: {
      async tables() {
        return ["public.profiles"];
      },
      async migration() {
        return "20261230120344";
      },
      async archive() {
        return Buffer.from("synthetic records and timestamps");
      },
    },
  };
}

it("backs up and restores a synthetic archive from independently read objects", async () => {
  const { storage, source } = fixture();
  const key = randomBytes(32);
  const id = await syntheticBackup(
    source,
    storage,
    key,
    new Date("2026-12-30T00:00:00Z"),
  );
  const restore = vi.fn();
  const cleanup = vi.fn();
  await syntheticRestore(storage, id, key, restore, cleanup);
  expect(restore).toHaveBeenCalledWith(
    Buffer.from("synthetic records and timestamps"),
  );
  expect(cleanup).toHaveBeenCalledOnce();
});

it("rejects a forged digest marker and a marker copied to another backup name", async () => {
  const { files, storage, source } = fixture();
  const key = randomBytes(32);
  const id = await syntheticBackup(source, storage, key, new Date());
  const encrypted = files.get(id + ".enc")!;
  const marker = files.get(id + ".complete")!;
  const other = randomUUID();
  files.set(other + ".enc", encrypted);
  files.set(other + ".complete", marker);
  const restore = vi.fn();
  const cleanup = vi.fn();
  await expect(
    syntheticRestore(storage, other, key, restore, cleanup),
  ).rejects.toThrow();
  files.set(
    id + ".complete",
    Buffer.from(createHash("sha256").update(encrypted).digest("hex")),
  );
  await expect(
    syntheticRestore(storage, id, key, restore, cleanup),
  ).rejects.toThrow();
  expect(restore).not.toHaveBeenCalled();
});

it("refuses unapproved scope, wrong migration and interrupted publication", async () => {
  const { files, storage, source } = fixture();
  const key = randomBytes(32);
  const now = new Date("2026-12-30T00:00:00Z");
  await expect(
    syntheticBackup(
      { ...source, tables: async () => ["public.workouts"] },
      storage,
      key,
      now,
    ),
  ).rejects.toThrow();
  await expect(
    syntheticBackup(
      { ...source, migration: async () => "unknown" },
      storage,
      key,
      now,
    ),
  ).rejects.toThrow();
  await expect(
    syntheticBackup(
      source,
      { ...storage, get: async () => Buffer.from("partial") },
      key,
      now,
    ),
  ).rejects.toThrow();
  expect([...files.keys()].every((name) => !name.endsWith(".complete"))).toBe(
    true,
  );
});

it("rejects modified data, missing markers and wrong keys and still cleans up", async () => {
  const { files, storage, source } = fixture();
  const key = randomBytes(32);
  const id = await syntheticBackup(
    source,
    storage,
    key,
    new Date("2026-12-30T00:00:00Z"),
  );
  const restore = vi.fn();
  const cleanup = vi.fn();
  await expect(
    syntheticRestore(storage, id, randomBytes(32), restore, cleanup),
  ).rejects.toThrow();
  files.set(id + ".enc", Buffer.from("changed"));
  await expect(
    syntheticRestore(storage, id, key, restore, cleanup),
  ).rejects.toThrow();
  files.delete(id + ".complete");
  await expect(
    syntheticRestore(storage, id, key, restore, cleanup),
  ).rejects.toThrow();
  expect(restore).not.toHaveBeenCalled();
  expect(cleanup).toHaveBeenCalledTimes(3);
});
