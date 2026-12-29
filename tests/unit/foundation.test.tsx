import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
afterEach(() => vi.unstubAllEnvs());

test("the initial HTML identifies the app and its readiness without JavaScript or Supabase", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", undefined);
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", undefined);
  const { default: Home } = await import("../../src/app/page");
  const html = renderToStaticMarkup(<Home />);
  expect(html).toMatch(/<h1[^>]*>MyGymFlow<\/h1>/);
  expect(html).toContain("Application foundation ready");
});
