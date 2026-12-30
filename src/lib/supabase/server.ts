import "server-only";
import { createServerClient } from "@supabase/ssr";
import type { Database } from "../../types/database.types";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { getSupabaseConfig } from "./env";

// Server Components can only read cookies. For writes, specify action or pass the response
// that the Route Handler will return, including the SDK's cache headers.
export async function createClient(response?: NextResponse | "action") {
  const { url, key } = getSupabaseConfig();
  const requestCookies = await cookies();
  return createServerClient<Database>(url, key, {
    cookies: {
      getAll: () => requestCookies.getAll(),
      setAll(updates, headers) {
        if (!response) return;
        if (response === "action") {
          for (const { name, value, options } of updates)
            requestCookies.set(name, value, options);
          return;
        }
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
