import { createClient as sdk } from "@supabase/supabase-js";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  ensureOwnProfile,
  getOwnProfile,
  updateOwnDisplayName,
} from "../../src/server/repositories/profiles";
import type { Database } from "../../src/types/database.types";

const factory = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("../../src/lib/supabase/server", () => ({ createClient: factory }));

const owner = {
  id: "synthetic-a",
  email: "a@example.invalid",
  email_confirmed_at: "2026-01-01",
};
const profile = {
  display_name: "Synthetic",
  created_at: "2026-01-01",
  updated_at: "2026-01-02",
};
const requests = vi.fn<typeof fetch>();
const getUser = vi.fn();
function reply(body: unknown, status = 200) {
  requests.mockResolvedValueOnce(Response.json(body, { status }));
}
function request(index: number) {
  const [url, options] = requests.mock.calls[index];
  const target = new URL(String(url));
  expect(target.pathname).toBe("/rest/v1/profiles");
  expect(target.searchParams.get("select")).toBe(
    "display_name,created_at,updated_at",
  );
  return {
    method: options?.method,
    owner: target.searchParams.get("id"),
    body: options?.body,
  };
}

beforeEach(() => {
  vi.resetAllMocks();
  const url = "https://synthetic.supabase.co";
  const key = "sb_publishable_synthetic";
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", url);
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", key);
  getUser.mockResolvedValue({ data: { user: owner }, error: null });
  factory.mockImplementation(() => {
    const client = sdk<Database>(url, key, {
      global: { fetch: requests },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
    client.auth.getUser = getUser;
    return client;
  });
});
afterEach(() => vi.unstubAllEnvs());

test("missing configuration short circuits client creation", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", undefined);
  expect(await ensureOwnProfile()).toEqual({
    ok: false,
    reason: "unavailable",
  });
  expect(factory).not.toHaveBeenCalled();
});
test.each([
  null,
  { ...owner, is_anonymous: true },
  { ...owner, email_confirmed_at: null },
])("denies invalid identity %# before a write", async (user) => {
  getUser.mockResolvedValue({ data: { user }, error: null });
  expect(await updateOwnDisplayName({ display_name: null })).toEqual({
    ok: false,
    reason: "unauthorized",
  });
  expect(requests).not.toHaveBeenCalled();
});
test("separate calls verify each identity and distinguish absent rows", async () => {
  reply([profile]);
  reply([]);
  expect(await getOwnProfile()).toEqual({ ok: true, profile });
  getUser.mockResolvedValue({
    data: { user: { ...owner, id: "synthetic-b" } },
    error: null,
  });
  expect(await getOwnProfile()).toEqual({ ok: true, profile: null });
  expect(factory).toHaveBeenCalledTimes(2);
  expect(request(0).owner).toBe("eq.synthetic-a");
  expect(request(1).owner).toBe("eq.synthetic-b");
});
test("initialization preserves existing data", async () => {
  reply([profile]);
  expect(await ensureOwnProfile()).toEqual({ ok: true, profile });
  expect(requests).toHaveBeenCalledTimes(1);
});
test("inserts only verified id on the same client", async () => {
  reply([]);
  reply({ ...profile, display_name: null }, 201);
  expect(await ensureOwnProfile()).toEqual({
    ok: true,
    profile: { ...profile, display_name: null },
  });
  expect(request(1)).toMatchObject({
    method: "POST",
    body: JSON.stringify({ id: owner.id }),
  });
  expect(factory).toHaveBeenCalledTimes(1);
  expect(getUser).toHaveBeenCalledTimes(1);
});
test("duplicate race reads the winner without overwriting", async () => {
  reply([]);
  reply({ code: "23505" }, 409);
  reply([profile]);
  expect(await ensureOwnProfile()).toEqual({ ok: true, profile });
  expect(request(2)).toMatchObject({ method: "GET", owner: "eq.synthetic-a" });
});
test("duplicate without visible winner fails closed", async () => {
  reply([]);
  reply({ code: "23505" }, 409);
  reply([]);
  expect(await ensureOwnProfile()).toEqual({
    ok: false,
    reason: "unavailable",
  });
});
test.each(["id", "created_at", "updated_at"])(
  "rejects submitted %s",
  async (key) => {
    expect(
      await updateOwnDisplayName({ display_name: null, [key]: "override" }),
    ).toEqual({ ok: false, reason: "invalid" });
    expect(requests).not.toHaveBeenCalled();
  },
);
test.each(["Synthetic", null])(
  "updates only the name for the verified owner %#",
  async (display_name) => {
    const updated = { ...profile, display_name };
    reply([updated]);
    expect(await updateOwnDisplayName({ display_name })).toEqual({
      ok: true,
      profile: updated,
    });
    expect(request(0)).toEqual({
      method: "PATCH",
      owner: "eq.synthetic-a",
      body: JSON.stringify({ display_name }),
    });
  },
);
test("filtered update reports absence without creating a row", async () => {
  reply([]);
  expect(await updateOwnDisplayName({ display_name: null })).toEqual({
    ok: true,
    profile: null,
  });
  expect(requests).toHaveBeenCalledTimes(1);
});
test("read error cannot trigger creation or expose provider detail", async () => {
  reply({ code: "42501", message: "internal details" }, 403);
  expect(await ensureOwnProfile()).toEqual({
    ok: false,
    reason: "unavailable",
  });
  expect(requests).toHaveBeenCalledTimes(1);
});
test("failed insert does not retry arbitrary errors", async () => {
  reply([]);
  reply({ code: "42501" }, 403);
  expect(await ensureOwnProfile()).toEqual({
    ok: false,
    reason: "unavailable",
  });
  expect(requests).toHaveBeenCalledTimes(2);
});
test("verification exceptions are sanitized", async () => {
  getUser.mockRejectedValue(new Error("internal details"));
  expect(await getOwnProfile()).toEqual({ ok: false, reason: "unavailable" });
  expect(requests).not.toHaveBeenCalled();
});
