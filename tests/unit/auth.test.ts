import { beforeEach, expect, test, vi } from "vitest";
import { login, logout } from "../../src/server/auth/actions";
import { requireUser } from "../../src/server/auth/identity";
import { loginInput } from "../../src/features/auth/schema";
const auth = vi.hoisted(() => ({
  getUser: vi.fn(),
  signInWithPassword: vi.fn(),
  signOut: vi.fn(),
}));
vi.mock("server-only", () => ({}));
vi.mock("../../src/lib/supabase/server", () => ({
  createClient: async () => ({ auth }),
}));
vi.mock("next/navigation", () => ({
  redirect: (path: string) => {
    throw Error("redirect " + path);
  },
}));
const user = {
  id: "owner",
  email: "member@example.invalid",
  email_confirmed_at: new Date().toISOString(),
};
function form() {
  const body = new FormData();
  body.set("email", user.email);
  body.set("password", " " + crypto.randomUUID() + " ");
  body.set("next", "https://example.invalid");
  return body;
}
beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://synthetic.supabase.co");
  vi.stubEnv(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    "sb_publishable_synthetic",
  );
  auth.getUser.mockResolvedValue({ data: { user } });
});
test("preserves password whitespace and ignores redirect input", async () => {
  const body = form();
  auth.signInWithPassword.mockResolvedValue({ data: { session: {} } });
  await expect(login({}, body)).rejects.toThrow("redirect /dashboard");
  expect(auth.signInWithPassword).toHaveBeenCalledWith({
    email: user.email,
    password: body.get("password"),
  });
});
test("rejects malformed and missing fields before auth", async () => {
  expect(loginInput.safeParse({ email: "invalid", password: 3 }).success).toBe(
    false,
  );
  expect(await login({}, new FormData())).toMatchObject({
    email: expect.any(String),
    password: expect.any(String),
  });
  expect(auth.signInWithPassword).not.toHaveBeenCalled();
});
test.each([
  [400, /incorrect/],
  [401, /incorrect/],
  [403, /incorrect/],
  [422, /incorrect/],
  [429, /Too many/],
  [500, /unavailable/],
] as const)("sanitizes status %i", async (status, message) => {
  auth.signInWithPassword.mockResolvedValue({
    error: { status, message: "private detail" },
  });
  const result = await login({}, form());
  expect(result.error).toMatch(message);
  expect(JSON.stringify(result)).not.toContain("private detail");
});
test("network failure is generic", async () => {
  auth.signInWithPassword.mockRejectedValue(Error("internal"));
  expect((await login({}, form())).error).toMatch(/unavailable/);
});
test("a provider response without a session never redirects", async () => {
  auth.signInWithPassword.mockResolvedValue({ data: { session: null } });
  expect((await login({}, form())).error).toMatch(/unavailable/);
});
test("identity outage denies access and cannot confirm logout", async () => {
  auth.getUser.mockRejectedValue(Error("private detail"));
  await expect(requireUser()).rejects.toThrow("redirect /login");
  expect(await logout()).toBe(
    "Could not confirm sign-out. Check your connection and retry.",
  );
  expect(auth.signOut).not.toHaveBeenCalled();
});
test("invalid configuration never attempts an identity request", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.invalid");
  await expect(requireUser()).rejects.toThrow("redirect /login");
  expect(auth.getUser).not.toHaveBeenCalled();
});
test("missing configuration denies protected requests", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
  await expect(requireUser()).rejects.toThrow("redirect /login");
  expect(auth.getUser).not.toHaveBeenCalled();
});
test.each([
  null,
  { ...user, is_anonymous: true },
  { ...user, email_confirmed_at: null },
  { ...user, email: null, user_metadata: { email: user.email } },
])("denies invalid identity %#", async (invalid) => {
  auth.getUser.mockResolvedValue({ data: { user: invalid } });
  await expect(requireUser()).rejects.toThrow("redirect /login");
  expect(await logout()).toMatch(/Could not/);
  expect(auth.signOut).not.toHaveBeenCalled();
});
test("an expired session cannot authorize access even with stale user data", async () => {
  auth.getUser.mockResolvedValue({
    data: { user },
    error: { code: "session_expired" },
  });
  await expect(requireUser()).rejects.toThrow("redirect /login");
});
test("verified logout revokes only this session", async () => {
  expect(await requireUser()).toBe(user.id);
  auth.signOut.mockResolvedValue({ error: null });
  await expect(logout()).rejects.toThrow("redirect /login");
  expect(auth.signOut).toHaveBeenCalledWith({ scope: "local" });
});
test("does not report successful revocation on failure", async () => {
  auth.signOut.mockResolvedValue({ error: Error("internal") });
  expect(await logout()).toMatch(/Could not/);
});
