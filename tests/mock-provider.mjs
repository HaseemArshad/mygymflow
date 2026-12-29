// Loaded only by the local Playwright process for the synthetic build.
import { Buffer } from "node:buffer";
import process from "node:process";
import { randomUUID } from "node:crypto";
const origin = "https://synthetic.supabase.co";
if (
  process.env.AUTH_TEST_MODE !== "mock" ||
  process.env.NEXT_PUBLIC_SUPABASE_URL !== origin
)
  throw Error("Expected synthetic environment");
const user = {
  id: randomUUID(),
  email: "member@example.invalid",
  email_confirmed_at: new Date().toISOString(),
  is_anonymous: false,
};
const encode = (obj) => Buffer.from(JSON.stringify(obj)).toString("base64url");
const token = [
  encode({ alg: "HS256", typ: "JWT" }),
  encode({ sub: user.id, exp: Math.floor(Date.now() / 1000) + 3600 }),
  encode(randomUUID()),
].join(".");
const { fetch, URL, Response, Headers } = globalThis;
globalThis.fetch = async (input, init) => {
  const url = new URL(input.url ?? input);
  if (!url.hostname.endsWith(".supabase.co")) return fetch(input, init);
  if (url.origin !== origin) throw Error("Unexpected provider");
  if (url.pathname === "/auth/v1/token") {
    if (JSON.parse(init.body).email !== user.email)
      return Response.json(
        { message: "internal test detail", code: "invalid_credentials" },
        { status: 400 },
      );
    return Response.json({
      user,
      access_token: token,
      refresh_token: randomUUID(),
      expires_in: 3600,
      token_type: "bearer",
    });
  }
  if (new Headers(init.headers).get("authorization") === "Bearer " + token) {
    if (url.pathname === "/auth/v1/user") return Response.json(user);
    if (url.pathname === "/auth/v1/logout") return Response.json({});
  }
  return Response.json({ message: "Denied" }, { status: 401 });
};
