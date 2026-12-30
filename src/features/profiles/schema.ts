import { z } from "zod";

export const profileInput = z.strictObject({
  display_name: z
    .string()
    .refine(
      (name) =>
        name.trim().length > 0 &&
        name === name.trim() &&
        !/\p{Cc}/u.test(name) &&
        Array.from(name).length <= 80,
      "Use 1 to 80 characters without surrounding whitespace or control characters.",
    )
    .nullable(),
});
