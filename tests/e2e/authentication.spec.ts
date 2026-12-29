import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";
const mode = process.env.AUTH_TEST_MODE;
test("guest cannot see the dashboard", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByText("You’re signed in.")).toHaveCount(0);
  if (mode === "empty") {
    await expect(
      page.getByText("Sign-in is currently unavailable."),
    ).toBeVisible();
    await expect(page.locator("form")).toHaveCount(0);
  }
});
for (const width of [320, 390, 1440]) {
  test("login at " + width, async ({ page }) => {
    test.skip(mode !== "mock");
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.name));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.type());
    });
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/login");
    await expect(page.getByRole("img")).toHaveJSProperty("complete", true);
    expect(
      await page
        .getByRole("img")
        .evaluate((i) => (i as HTMLImageElement).naturalWidth),
    ).toBeGreaterThan(0);
    if (width !== 320)
      await page.screenshot({ path: "test-results/login-" + width + ".png" });
    const email = page.getByLabel("Email", { exact: true });
    await page.keyboard.press("Tab");
    await expect(email).toBeFocused();
    await expect(email).toHaveAttribute("autocomplete", "username");
    await expect(page.locator("#password")).toHaveAttribute(
      "autocomplete",
      "current-password",
    );
    const submit = page.getByRole("button", { name: "Sign in" });
    await submit.click();
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    await expect(page.getByText("Enter a valid password.")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    expect(errors).toEqual([]);
  });
}
test("password failure, successful POST, reload and local logout", async ({
  page,
}) => {
  test.skip(mode !== "mock");
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.name));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.type());
  });
  await page.goto("/login?next=https://example.invalid");
  for (const name of ["unknown", "member"]) {
    await page.locator("#email").fill(name + "@example.invalid");
    await page.locator("#password").fill(randomUUID());
    await page.getByRole("button", { name: "Sign in" }).click();
    if (name === "unknown")
      await expect(
        page.getByText("The email or password is incorrect."),
      ).toBeVisible();
  }
  await expect(page).toHaveURL(/\/dashboard$/);
  const response = await page.reload();
  expect(response?.headers()["cache-control"]).toContain("no-store");
  await expect(page.getByText("You’re signed in.")).toBeVisible();
  await page
    .getByRole("img")
    .evaluate((img) => (img as HTMLImageElement).decode());
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(page.getByRole("button", { name: "Sign out" })).toBeInViewport(
      { ratio: 1 },
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if (width !== 320)
      await page.screenshot({
        path: "test-results/dashboard-" + width + ".png",
      });
  }
  await page.getByText("Sign out").click();
  await expect(page).toHaveURL(/\/login$/);
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login$/);
  expect(errors).toEqual([]);
});
