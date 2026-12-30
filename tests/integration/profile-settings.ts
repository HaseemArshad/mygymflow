import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { z } from "zod";

export function validateSettings(
  input: unknown,
  link: unknown,
  ref: string,
  optIn: string | undefined,
) {
  const project = z
    .object({
      name: z.literal("mygymflow-dev"),
      ref: z.string().regex(/^[a-z]{20}$/),
    })
    .safeParse(link);
  if (!project.success || project.data.ref !== ref || optIn !== "mygymflow-dev")
    throw Error("Check development link and explicit test write approval.");
  const settings = z
    .strictObject({
      NEXT_PUBLIC_SUPABASE_URL: z.literal("https://" + ref + ".supabase.co"),
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z
        .string()
        .regex(/^sb_publishable_[A-Za-z0-9_-]+$/),
      MYGYMFLOW_TEST_PROJECT_REF: z.literal(ref),
      MYGYMFLOW_TEST_USER_A_EMAIL: z.email(),
      MYGYMFLOW_TEST_USER_B_EMAIL: z.email(),
      MYGYMFLOW_TEST_USER_A_PASSWORD: z.string().min(1),
      MYGYMFLOW_TEST_USER_B_PASSWORD: z.string().min(1),
    })
    .safeParse(input);
  if (!settings.success) throw Error("Check private synthetic test settings.");
  const s = settings.data;
  if (
    s.MYGYMFLOW_TEST_USER_A_EMAIL.toLowerCase() ===
      s.MYGYMFLOW_TEST_USER_B_EMAIL.toLowerCase() ||
    s.MYGYMFLOW_TEST_USER_A_PASSWORD === s.MYGYMFLOW_TEST_USER_B_PASSWORD
  )
    throw Error("Use distinct synthetic accounts and passwords.");
  return s;
}

export function loadSettings() {
  return validateSettings(
    parseEnv(readFileSync(".env.database-test.local", "utf8")),
    JSON.parse(readFileSync("supabase/.temp/linked-project.json", "utf8")),
    readFileSync("supabase/.temp/project-ref", "utf8").trim(),
    process.env.MYGYMFLOW_ALLOW_REMOTE_TEST_WRITES,
  );
}
