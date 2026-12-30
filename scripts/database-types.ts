import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { z } from "zod";

const ref = readFileSync("supabase/.temp/project-ref", "utf8").trim();
const link = z
  .object({
    name: z.literal("mygymflow-dev"),
    ref: z.string().regex(/^[a-z]{20}$/),
  })
  .parse(
    JSON.parse(readFileSync("supabase/.temp/linked-project.json", "utf8")),
  );
if (
  link.ref !== ref ||
  new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").origin !==
    "https://" + ref + ".supabase.co"
)
  throw Error("Development project mismatch.");

const generated = execFileSync(
  process.execPath,
  [
    "node_modules/supabase/dist/supabase.js",
    "gen",
    "types",
    "--remote=" + ref,
    "--lang",
    "typescript",
    "--schema",
    "public",
  ],
  { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] },
).replaceAll("\r\n", "\n");
if (
  !generated.startsWith("export type Json") ||
  !generated.includes("export type Database") ||
  !generated.includes("      profiles: {") ||
  /^ {2}(auth|storage|app_private):/m.test(generated)
)
  throw Error("Unexpected schema output.");

const path = "src/types/database.types.ts";
if (process.argv[2] === "--check") {
  if (generated !== readFileSync(path, "utf8").replaceAll("\r\n", "\n"))
    throw Error(
      "Public schema types differ. Review the migration history before regenerating.",
    );
  console.log("Public types match development.");
} else {
  mkdirSync("src/types", { recursive: true });
  const temporary = path + "." + process.pid + ".tmp";
  writeFileSync(temporary, generated, { flag: "wx" });
  renameSync(temporary, path);
  console.log("Generated " + path);
}
