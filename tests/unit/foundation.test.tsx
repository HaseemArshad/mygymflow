import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
afterEach(() => vi.unstubAllEnvs());

test("the initial HTML identifies the app and hides sign-in without JavaScript or Supabase", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", undefined);
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", undefined);
  const { default: Home } = await import("../../src/app/page");
  const html = renderToStaticMarkup(<Home />);
  expect(html).toMatch(/<h1[^>]*>MyGymFlow<\/h1>/);
  expect(html).toContain("/branding/gym-cat.svg");
  expect(html).not.toContain('href="/login"');
});

test("configured home links to sign in without JavaScript", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://synthetic.supabase.co");
  vi.stubEnv(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    "sb_publishable_synthetic",
  );
  const { default: Home } = await import("../../src/app/page");
  expect(renderToStaticMarkup(<Home />)).toContain('href="/login"');
});
