import { Brand } from "../components/branding/brand";
import { isConfigured } from "../lib/supabase/env";
export default function Home() {
  return (
    <main>
      <section className="panel text-center" aria-label="MyGymFlow">
        <Brand />
        {isConfigured() && (
          <a className="action mt-4" href="/login">
            Sign in
          </a>
        )}
      </section>
    </main>
  );
}
