import { z } from "zod";
export const loginInput = z.object({
  email: z.string().trim().max(254).pipe(z.email()),
  password: z.string().min(1).max(4096),
});
export type Feedback = { email?: string; password?: string; error?: string };
export function failure(status?: number): Feedback {
  if (status === 429)
    return { error: "Too many attempts. Wait a few minutes and try again." };
  if (status === 400 || status === 401 || status === 403 || status === 422)
    return { error: "The email or password is incorrect." };
  return { error: "Sign-in is unavailable. Please try again later." };
}
