import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
const css = readFileSync("src/app/globals.css", "utf8");
function luminance(token: string) {
  const hex = css.match(new RegExp("--" + token + ":\\s*#([a-f0-9]{6})"))![1];
  const [r, g, b] = hex.match(/../g)!.map((pair) => {
    const x = parseInt(pair, 16) / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
test("dark theme text, buttons, states and interactive borders meet AA contrast targets", () => {
  for (const tone of [
    "foreground",
    "muted-foreground",
    "primary",
    "strong",
    "soft",
    "destructive",
    "warning",
    "success",
    "input",
  ]) {
    const base = ["primary", "strong"].includes(tone)
      ? "background"
      : "elevated";
    const ratio = (luminance(tone) + 0.05) / (luminance(base) + 0.05);
    expect(ratio, tone).toBeGreaterThanOrEqual(tone === "input" ? 3 : 4.5);
  }
});
