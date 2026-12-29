import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { getSupabaseConfig } from "./env";

// Server Components can only read cookies. For writes, pass the response
// that the Route Handler will return, including the SDK's cache headers.
export async function createClient(response?: NextResponse) {
  const { url, key } = getSupabaseConfig();
  const requestCookies = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => requestCookies.getAll(),
      setAll(updates, headers) {
        if (!response) return;
        for (const [name, value] of Object.entries(headers)) {
          response.headers.set(name, value);
        }
        for (const { name, value, options } of updates) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });
}
