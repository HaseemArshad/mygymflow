import { afterEach, expect, test, vi } from "vitest";
import { createBrowserClient } from "@supabase/ssr";
import { createClient } from "../../src/lib/supabase/client";

vi.mock("client-only", () => ({}));
vi.mock("@supabase/ssr", () => ({ createBrowserClient: vi.fn() }));
afterEach(() => vi.unstubAllEnvs());

test("only initializes on demand with validated public settings", () => {
  const url = "https://example.supabase.co";
  const key = "sb_publishable_synthetic";
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", url);
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", undefined);
  expect(createClient).toThrow(/Missing/);
  expect(createBrowserClient).not.toHaveBeenCalled();
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", key);
  createClient();
  expect(createBrowserClient).toHaveBeenCalledWith(url, key);
});
