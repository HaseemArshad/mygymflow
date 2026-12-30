import "server-only";
import { profileInput } from "../../features/profiles/schema";
import { isConfigured } from "../../lib/supabase/env";
import { createClient } from "../../lib/supabase/server";
import type { Tables } from "../../types/database.types";
import { verifiedId } from "../auth/identity";

const fields = "display_name, created_at, updated_at";
type Profile = Omit<Tables<"profiles">, "id">;
type Client = Awaited<ReturnType<typeof createClient>>;
type Result =
  | { ok: true; profile: Profile | null }
  | { ok: false; reason: "unauthorized" | "invalid" | "unavailable" };
const unavailable = { ok: false, reason: "unavailable" } as const;

async function withOwner(
  operation: (client: Client, id: string) => Promise<Result>,
): Promise<Result> {
  if (!isConfigured()) return unavailable;
  try {
    const client = await createClient();
    const id = await verifiedId(client);
    if (!id) return { ok: false, reason: "unauthorized" };
    return await operation(client, id);
  } catch {
    return unavailable;
  }
}

async function read(client: Client, id: string): Promise<Result> {
  const { data, error } = await client
    .from("profiles")
    .select(fields)
    .eq("id", id)
    .maybeSingle();
  return error ? unavailable : { ok: true, profile: data };
}

export function getOwnProfile() {
  return withOwner(read);
}

export function ensureOwnProfile() {
  return withOwner(async (client, id) => {
    const existing = await read(client, id);
    if (!existing.ok || existing.profile) return existing;
    const { data, error } = await client
      .from("profiles")
      .insert({ id })
      .select(fields)
      .single();
    // A concurrent initializer may have created the row. Never upsert over its name.
    if (error?.code === "23505") {
      const winner = await read(client, id);
      return winner.ok && winner.profile ? winner : unavailable;
    }
    return error || !data ? unavailable : { ok: true, profile: data };
  });
}

export function updateOwnDisplayName(input: unknown) {
  return withOwner(async (client, id) => {
    const parsed = profileInput.safeParse(input);
    if (!parsed.success) return { ok: false, reason: "invalid" };
    const { data, error } = await client
      .from("profiles")
      .update(parsed.data)
      .eq("id", id)
      .select(fields)
      .maybeSingle();
    return error ? unavailable : { ok: true, profile: data };
  });
}
