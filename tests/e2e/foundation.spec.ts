import { expect, test } from "@playwright/test";

for (const [width, height] of [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1440, 900],
]) {
  test(`foundation renders at ${width}x${height}`, async ({ page }) => {
    const errors: string[] = [];
    const externalRequests: string[] = [];
    await page.route(/^https?:\/\/(?!127\.0\.0\.1:3100\/)/, (route) => {
      externalRequests.push(route.request().resourceType());
      return route.abort();
    });
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("MyGymFlow");
    await expect(
      page.getByRole("heading", { name: "MyGymFlow", level: 1 }),
    ).toBeVisible();
    const mascot = page.getByRole("img", {
      name: "Seated cat beneath a pink barbell",
    });
    await expect(mascot).toBeInViewport({ ratio: 1 });
    await mascot.evaluate((img) => (img as HTMLImageElement).decode());
    const link = page.getByRole("link", { name: "Sign in" });
    if (process.env.AUTH_TEST_MODE === "mock") {
      await expect(link).toHaveAttribute("href", "/login");
      await expect(link).toBeInViewport({ ratio: 1 });
      await page.keyboard.press("Tab");
      await expect(link).toBeFocused();
    } else if (process.env.AUTH_TEST_MODE === "empty")
      await expect(link).toHaveCount(0);
    await expect(page.locator("main p")).toHaveCount(0);
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(12, 12, 15)",
    );
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    expect(errors).toEqual([]);
    expect(externalRequests).toEqual([]);
  });
}
