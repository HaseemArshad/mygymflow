import { randomBytes } from "node:crypto";
import { expect, it } from "vitest";
import { decryptArchive, encryptArchive } from "../../scripts/backup/envelope";

it("authenticates synthetic archive bytes and rejects damage or incorrect keys", () => {
  const key = randomBytes(32);
  const archive = Buffer.from("synthetic archive");
  const encrypted = encryptArchive(archive, key);
  expect(decryptArchive(encrypted, key)).toEqual(archive);
  expect(encryptArchive(archive, key)).not.toEqual(encrypted);
  expect(() => decryptArchive(encrypted, randomBytes(32))).toThrow();
  for (const offset of [0, 4, 16, encrypted.length - 1]) {
    const changed = Buffer.from(encrypted);
    changed[offset] ^= 1;
    expect(() => decryptArchive(changed, key)).toThrow();
  }
  expect(() => decryptArchive(encrypted.subarray(0, 20), key)).toThrow();
});
