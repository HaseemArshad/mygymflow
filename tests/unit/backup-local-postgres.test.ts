import { randomBytes } from "node:crypto";
import { expect, it } from "vitest";
import { createLocalPostgresSource } from "../../scripts/backup/local-postgres";
import {
  syntheticBackup,
  syntheticRestore,
} from "../../scripts/backup/synthetic-pipeline";

it.skipIf(process.env.MGF_LOCAL_PG_TEST !== "1")(
  "exports and encrypts an actual local PostgreSQL archive",
  async () => {
    const source = createLocalPostgresSource({
      bin: process.env.MGF_LOCAL_PG_BIN!,
      port: Number(process.env.MGF_LOCAL_PG_PORT),
      database: "postgres",
      user: "postgres",
      password: "synthetic-local-fixture-password",
    });
    const files = new Map<string, Buffer>();
    const storage = {
      async put(name: string, value: Buffer) {
        files.set(name, Buffer.from(value));
      },
      async get(name: string) {
        const value = files.get(name);
        if (!value) throw new Error("Missing object");
        return value;
      },
    };
    const key = randomBytes(32);
    const id = await syntheticBackup(source, storage, key, new Date());
    let restored = Buffer.alloc(0);
    await syntheticRestore(
      storage,
      id,
      key,
      async (archive) => {
        restored = Buffer.from(archive);
      },
      async () => {},
    );
    expect(restored.subarray(0, 5).toString()).toBe("PGDMP");
  },
);

it.skipIf(process.env.MGF_LOCAL_PG_UNEXPECTED !== "1")(
  "rejects an unexpected real application table",
  async () => {
    const source = createLocalPostgresSource({
      bin: process.env.MGF_LOCAL_PG_BIN!,
      port: Number(process.env.MGF_LOCAL_PG_PORT),
      database: "postgres",
      user: "postgres",
      password: "synthetic-local-fixture-password",
    });
    await expect(source.tables()).rejects.toThrow("inventory");
  },
);
