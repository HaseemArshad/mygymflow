import { expect, test } from "vitest";
import { profileInput } from "../../src/features/profiles/schema";

test.each([null, "Synthetic A", "A".repeat(80), "\u{1F431}".repeat(80)])(
  "allows valid name %#",
  (display_name) => {
    expect(profileInput.safeParse({ display_name }).success).toBe(true);
  },
);
test.each(["", " ", " A", "A ", "A\nB", "A".repeat(81), undefined, 42])(
  "rejects invalid name %#",
  (display_name) => {
    expect(profileInput.safeParse({ display_name }).success).toBe(false);
  },
);
test.each(["id", "updated_at", "created_at"])("rejects submitted %s", (key) => {
  expect(
    profileInput.safeParse({ display_name: null, [key]: "unexpected" }).success,
  ).toBe(false);
});
