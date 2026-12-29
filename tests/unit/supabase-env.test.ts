import { afterEach, expect, test, vi } from "vitest";
import { getSupabaseConfig } from "../../src/lib/supabase/env";

afterEach(() => vi.unstubAllEnvs());

test.each([
  undefined,
  "",
  "   ",
  "http://example.supabase.co",
  "https://user@example.supabase.co",
  "https://example.supabase.co.invalid",
  "https://example.supabase.co/path",
  "invalid",
])("rejects unsafe or missing origins (%#)", (value) => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", value);
  expect(getSupabaseConfig).toThrow(
    /^(Missing|Invalid) Supabase configuration: NEXT_PUBLIC_SUPABASE_URL$/,
  );
});

test.each([
  undefined,
  "",
  " ",
  "sb_publishable_",
  "sb_secret_rejected",
  "broken key",
])("reports only the key name (%#)", (value) => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", value);
  expect(getSupabaseConfig).toThrow(
    /^(Missing|Invalid) Supabase configuration: NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY$/,
  );
});
