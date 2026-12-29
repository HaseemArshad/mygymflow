"use server";
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import { failure, loginInput, type Feedback } from "../../features/auth/schema";
import { verifiedId } from "./identity";

export async function login(
  _previous: Feedback,
  form: FormData,
): Promise<Feedback> {
  if (!(form instanceof FormData)) return failure(400);
  const input = loginInput.safeParse({
    email: form.get("email"),
    password: form.get("password"),
  });
  if (!input.success) {
    const fields = input.error.flatten().fieldErrors;
    return {
      ...(fields.email && { email: "Enter a valid email address." }),
      ...(fields.password && { password: "Enter a valid password." }),
    };
  }
  try {
    const client = await createClient("action");
    const { data, error } = await client.auth.signInWithPassword(input.data);
    if (error || !data.session) return failure(error?.status);
  } catch {
    return failure();
  }
  redirect("/dashboard");
}
export async function logout() {
  const failed = "Could not confirm sign-out. Check your connection and retry.";
  try {
    const client = await createClient("action");
    if (await verifiedId(client)) {
      const { error } = await client.auth.signOut({ scope: "local" });
      if (error) return failed;
    } else return failed;
  } catch {
    return failed;
  }
  redirect("/login");
}
