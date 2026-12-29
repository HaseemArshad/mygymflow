import { getSupabaseConfig } from "../src/lib/supabase/env.ts";

export async function checkSupabase(request = fetch) {
  let config;
  try {
    config = getSupabaseConfig();
  } catch {
    return "Missing or invalid development Supabase configuration.";
  }

  const endpoint = new URL("/auth/v1/settings", config.url);
  const options = {
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  } as const;
  try {
    const control = await request(endpoint, options);
    await control.body?.cancel();
    if (![401, 403].includes(control.status))
      return "Cannot confirm that the API requires a key.";

    const result = await request(endpoint, {
      ...options,
      headers: { apikey: config.key },
    });
    if (!result.ok) {
      await result.body?.cancel();
      return [401, 403].includes(result.status)
        ? "API rejected the publishable key."
        : "Supabase Auth API unavailable.";
    }
    const settings: unknown = await result.json();
    if (
      !settings ||
      typeof settings !== "object" ||
      !("disable_signup" in settings) ||
      typeof settings.disable_signup !== "boolean"
    )
      return "Unexpected Auth settings response.";
    return null;
  } catch {
    return "Could not complete the Supabase Auth request.";
  }
}

if (import.meta.main) {
  if (process.env.VERCEL || process.env.NODE_ENV === "production") {
    console.error("Run this diagnostic only in local development.");
    process.exitCode = 1;
  } else {
    const failure = await checkSupabase(async (input, options) => {
      const mode = options?.headers ? "publishable key" : "no key";
      const response = await fetch(input, options);
      console.log(`GET /auth/v1/settings (${mode}) -> HTTP ${response.status}`);
      return response;
    });
    if (failure) {
      console.error(failure);
      process.exitCode = 1;
    } else {
      console.log(
        "Configuration valid. Supabase Auth reachable. Publishable key accepted. Database and sign-in untested.",
      );
    }
  }
}
