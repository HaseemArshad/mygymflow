import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig, isConfigured } from "./lib/supabase/env";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const refreshHeaders = new Headers();
  if (isConfigured()) {
    const { url, key } = getSupabaseConfig();
    const client = createServerClient(url, key, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(updates, headers) {
          for (const { name, value } of updates)
            request.cookies.set(name, value);
          const next = NextResponse.next({ request });
          for (const cookie of response.cookies.getAll())
            next.cookies.set(cookie);
          for (const { name, value, options } of updates)
            next.cookies.set(name, value, options);
          // Rebuilding the response for a later cookie batch must retain SDK cache directives.
          for (const [name, value] of Object.entries(headers))
            refreshHeaders.set(name, value);
          refreshHeaders.forEach((value, name) =>
            next.headers.set(name, value),
          );
          response = next;
        },
      },
    });
    try {
      await client.auth.getClaims();
    } catch {
      // A failed refresh grants nothing. Pages and actions verify identity independently.
    }
  }
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
export const config = { matcher: ["/login", "/dashboard/:path*"] };
