import { redirect } from "next/navigation";
import { Brand } from "@/components/branding/brand";
import { LoginForm } from "@/components/auth/login-form";
import { isConfigured } from "@/lib/supabase/env";
import { currentId } from "@/server/auth/identity";
export default async function Login() {
  if (await currentId()) redirect("/dashboard");
  return (
    <main>
      <section className="panel">
        <Brand />
        {isConfigured() ? (
          <LoginForm />
        ) : (
          <p className="mt-6 text-center text-muted-foreground">
            Sign-in is currently unavailable.
          </p>
        )}
      </section>
    </main>
  );
}
