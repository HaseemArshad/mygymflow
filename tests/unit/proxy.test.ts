import { expect, test, vi } from "vitest";
import { NextRequest } from "next/server";
import type { CookieMethodsServer } from "@supabase/ssr";
import { proxy } from "../../src/proxy";
vi.mock("@supabase/ssr", () => ({
  createServerClient: (
    _url: string,
    _key: string,
    { cookies }: { cookies: CookieMethodsServer },
  ) => ({
    auth: {
      getClaims: async () => {
        await cookies.setAll?.(
          [
            {
              name: "session",
              value: "updated",
              options: { path: "/", secure: true },
            },
          ],
          { Pragma: "no-cache" },
        );
        await cookies.setAll?.(
          [{ name: "old", value: "", options: { maxAge: 0 } }],
          { Expires: "0" },
        );
      },
    },
  }),
}));
test("refresh forwards cookies to server and browser and preserves SDK cache controls", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://synthetic.supabase.co");
  vi.stubEnv(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    "sb_publishable_synthetic",
  );
  const request = new NextRequest("https://example.invalid/dashboard");
  const result = await proxy(request);
  expect(request.cookies.get("session")?.value).toBe("updated");
  expect(result.headers.get("x-middleware-request-cookie")).toContain(
    "session=updated",
  );
  expect(result.cookies.get("session")).toMatchObject({
    value: "updated",
    secure: true,
  });
  expect(result.headers.get("pragma")).toBe("no-cache");
  expect(result.headers.get("expires")).toBe("0");
  expect(result.cookies.get("old")?.maxAge).toBe(0);
  expect(result.headers.get("cache-control")).toContain("no-store");
});
