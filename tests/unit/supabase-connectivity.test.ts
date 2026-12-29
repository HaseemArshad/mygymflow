import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { checkSupabase } from "../../scripts/check-supabase";

const key = "sb_publishable_synthetic";
beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", key);
});
afterEach(() => vi.unstubAllEnvs());

test("requires a denied control and a valid settings response", async () => {
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response(null, { status: 401 }))
    .mockResolvedValueOnce(Response.json({ disable_signup: true }));
  expect(await checkSupabase(request)).toBeNull();
  expect(request.mock.calls[0][1]?.headers).toBeUndefined();
  expect(request.mock.calls[1][1]).toMatchObject({
    redirect: "error",
    headers: { apikey: key },
  });
});

test("invalid configuration prevents requests", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", undefined);
  const request = vi.fn();
  expect(await checkSupabase(request)).toMatch(/configuration/);
  expect(request).not.toHaveBeenCalled();
});

test.each([200, 302, 503])("stops if control returns %i", async (status) => {
  const request = vi.fn().mockResolvedValue(new Response(null, { status }));
  expect(await checkSupabase(request)).toMatch(/Cannot confirm/);
  expect(request).toHaveBeenCalledTimes(1);
});

test.each([
  [403, /rejected/],
  [500, /unavailable/],
  [200, /Unexpected/],
] as const)("sanitizes HTTP %i", async (status, message) => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 401 }))
    .mockResolvedValueOnce(Response.json({ detail: key }, { status }));
  const failure = await checkSupabase(request);
  expect(failure).toMatch(message);
  expect(failure).not.toContain(key);
});

test.each(["TimeoutError", "TypeError"])("sanitizes %s", async (name) => {
  const request = vi.fn().mockRejectedValue(new DOMException(key, name));
  expect(await checkSupabase(request)).toBe(
    "Could not complete the Supabase Auth request.",
  );
});
