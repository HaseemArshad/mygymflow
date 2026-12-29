import { z } from "zod";

// Only accept hosted project origins. Never send a key to an arbitrary URL.
const projectUrl = z.string().regex(/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/);
const publishableKey = z.string().regex(/^sb_publishable_[A-Za-z0-9_-]+$/);

function required(
  name: string,
  value: string | undefined,
  schema: z.ZodString,
) {
  if (!value?.trim())
    throw new Error(`Missing Supabase configuration: ${name}`);
  if (!schema.safeParse(value).success)
    throw new Error(`Invalid Supabase configuration: ${name}`);
  return value;
}

export function getSupabaseConfig() {
  return {
    url: required(
      "NEXT_PUBLIC_SUPABASE_URL",
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      projectUrl,
    ),
    key: required(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      publishableKey,
    ),
  };
}

export function isConfigured() {
  try {
    getSupabaseConfig();
    return true;
  } catch {
    return false;
  }
}
