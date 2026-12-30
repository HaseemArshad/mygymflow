import {
  createHash,
  createHmac,
  randomUUID,
  timingSafeEqual,
} from "node:crypto";
import { z } from "zod";
import { decryptArchive, encryptArchive } from "./envelope";
import { verifyInventory } from "./policy";

// This adapter is intentionally limited to synthetic testing. A live provider
// must establish its own independent remote inventory and authentication.
export interface SyntheticStorage {
  put(name: string, bytes: Buffer): Promise<void>;
  get(name: string): Promise<Buffer>;
}

export interface SyntheticSource {
  tables(): Promise<string[]>;
  migration(): Promise<string>;
  archive(): Promise<Buffer>;
}

const payload = z
  .object({
    format: z.literal(1),
    environment: z.literal("synthetic"),
    migration: z.literal("20261230120344"),
    tables: z.array(z.string()),
    snapshot: z.string().datetime(),
    archive: z.string(),
    digest: z.string().regex(/^[a-f0-9]{64}$/),
  })
  .strict();

function digest(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function completionMarker(id: string, encrypted: Buffer, key: Buffer): Buffer {
  if (key.length !== 32) throw new Error("Invalid recovery key");
  return createHmac("sha256", key)
    .update("mygymflow synthetic completion v1\0")
    .update(id)
    .update("\0")
    .update(encrypted)
    .digest();
}

/** The marker is written only after encrypted bytes are independently read back. */
export async function syntheticBackup(
  source: SyntheticSource,
  storage: SyntheticStorage,
  key: Buffer,
  now: Date,
): Promise<string> {
  const tables = await source.tables();
  verifyInventory(tables);
  const migration = await source.migration();
  if (migration !== "20261230120344") throw new Error("Migration mismatch");
  const archive = await source.archive();
  if (!archive.length) throw new Error("Empty archive");
  const manifest = payload.parse({
    format: 1,
    environment: "synthetic",
    migration,
    tables,
    snapshot: now.toISOString(),
    archive: archive.toString("base64"),
    digest: digest(archive),
  });
  const encrypted = encryptArchive(Buffer.from(JSON.stringify(manifest)), key);
  const id = randomUUID();
  await storage.put(id + ".enc", encrypted);
  const remote = await storage.get(id + ".enc");
  if (!remote.equals(encrypted)) throw new Error("Remote verification failed");
  const recovered = parseSyntheticBackup(remote, key);
  if (!recovered.archive.equals(archive))
    throw new Error("Archive verification failed");
  await storage.put(id + ".complete", completionMarker(id, remote, key));
  return id;
}

export function parseSyntheticBackup(encrypted: Buffer, key: Buffer) {
  const parsed = payload.parse(
    JSON.parse(decryptArchive(encrypted, key).toString("utf8")),
  );
  verifyInventory(parsed.tables);
  const archive = Buffer.from(parsed.archive, "base64");
  if (!archive.length || digest(archive) !== parsed.digest)
    throw new Error("Archive digest mismatch");
  return { archive, manifest: parsed };
}

export async function syntheticRestore(
  storage: SyntheticStorage,
  id: string,
  key: Buffer,
  restore: (archive: Buffer) => Promise<void>,
  cleanup: () => Promise<void>,
): Promise<void> {
  if (!/^[0-9a-f-]{36}$/.test(id)) throw new Error("Invalid backup ID");
  try {
    const encrypted = await storage.get(id + ".enc");
    const marker = await storage.get(id + ".complete");
    const expected = completionMarker(id, encrypted, key);
    if (marker.length !== expected.length || !timingSafeEqual(marker, expected))
      throw new Error("Invalid completion marker");
    const recovered = parseSyntheticBackup(encrypted, key);
    await restore(recovered.archive);
  } finally {
    await cleanup();
  }
}
