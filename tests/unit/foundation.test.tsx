import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Home from "../../src/app/page";

test("the initial HTML identifies the app and its readiness without JavaScript", () => {
  const html = renderToStaticMarkup(<Home />);
  expect(html).toMatch(/<h1[^>]*>MyGymFlow<\/h1>/);
  expect(html).toContain("Application foundation ready");
});
