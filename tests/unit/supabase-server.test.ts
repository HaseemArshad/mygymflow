import { afterEach, expect, test, vi } from "vitest";
import { NextResponse } from "next/server";
import type { CookieMethodsServer } from "@supabase/ssr";
import { createClient } from "../../src/lib/supabase/server";

const mocks = vi.hoisted(() => ({
  cookies: vi.fn(),
  client: vi.fn(
    (_url: string, _key: string, options: { cookies: CookieMethodsServer }) =>
      options,
  ),
}));
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ cookies: mocks.cookies }));
vi.mock("@supabase/ssr", () => ({ createServerClient: mocks.client }));
afterEach(() => vi.unstubAllEnvs());

test("isolates request cookies and forwards writes with cache headers only to a supplied response", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", undefined);
  await expect(createClient()).rejects.toThrow(/Missing/);
  expect(mocks.cookies).not.toHaveBeenCalled();
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
  vi.stubEnv(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    "sb_publishable_synthetic",
  );
  for (const value of ["one", "two"])
    mocks.cookies.mockResolvedValueOnce({
      getAll: () => [{ name: "sample", value }],
    });
  const response = new NextResponse();
  await createClient();
  await createClient(response);
  const [first, second] = mocks.client.mock.calls.map(
    (call) => call[2].cookies,
  );
  expect(first.getAll()).toEqual([{ name: "sample", value: "one" }]);
  expect(second.getAll()).toEqual([{ name: "sample", value: "two" }]);
  const updates = [
    { name: "sample", value: "updated", options: { path: "/" } },
  ];
  const headers = { "Cache-Control": "private, no-store" };
  first.setAll?.(updates, headers);
  expect(response.cookies.has("sample")).toBe(false);
  second.setAll?.(updates, headers);
  expect(response.cookies.get("sample")?.value).toBe("updated");
  expect(response.headers.get("Cache-Control")).toBe("private, no-store");
});
