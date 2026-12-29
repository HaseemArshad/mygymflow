import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import { isConfigured } from "../../lib/supabase/env";
export async function verifiedId(
  client: Awaited<ReturnType<typeof createClient>>,
) {
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  return !error &&
    user &&
    !user.is_anonymous &&
    user.email_confirmed_at &&
    user.email
    ? user.id
    : null;
}
export async function currentId() {
  if (!isConfigured()) return null;
  try {
    return await verifiedId(await createClient());
  } catch {
    return null;
  }
}
export async function requireUser() {
  const id = await currentId();
  if (!id) redirect("/login");
  return id;
}
