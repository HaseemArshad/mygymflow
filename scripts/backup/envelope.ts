import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const MAGIC = Buffer.from("MGF1");
const NONCE_BYTES = 12;
const TAG_BYTES = 16;
const KEY_BYTES = 32;

/**
 * Authenticates the version, nonce and ciphertext as a single envelope.
 * The caller must protect the independently recoverable key.
 */
export function encryptArchive(archive: Buffer, key: Buffer): Buffer {
  if (key.length !== KEY_BYTES) throw new Error("Invalid recovery key");
  const nonce = randomBytes(NONCE_BYTES);
  const header = Buffer.concat([MAGIC, nonce]);
  const cipher = createCipheriv("aes-256-gcm", key, nonce);
  cipher.setAAD(header);
  const ciphertext = Buffer.concat([cipher.update(archive), cipher.final()]);
  return Buffer.concat([header, cipher.getAuthTag(), ciphertext]);
}

/** Returns plaintext only after GCM authentication succeeds. */
export function decryptArchive(envelope: Buffer, key: Buffer): Buffer {
  const headerLength = MAGIC.length + NONCE_BYTES;
  if (key.length !== KEY_BYTES || envelope.length < headerLength + TAG_BYTES) {
    throw new Error("Invalid encrypted archive");
  }
  const header = envelope.subarray(0, headerLength);
  if (!header.subarray(0, MAGIC.length).equals(MAGIC)) {
    throw new Error("Unsupported encrypted archive");
  }
  const decipher = createDecipheriv(
    "aes-256-gcm",
    key,
    header.subarray(MAGIC.length),
  );
  decipher.setAAD(header);
  decipher.setAuthTag(
    envelope.subarray(headerLength, headerLength + TAG_BYTES),
  );
  return Buffer.concat([
    decipher.update(envelope.subarray(headerLength + TAG_BYTES)),
    decipher.final(),
  ]);
}
