import { Brand } from "../components/branding/brand";
import { isConfigured } from "../lib/supabase/env";
export default function Home() {
  return (
    <main>
      <section className="panel text-center" aria-label="MyGymFlow">
        <Brand />
        <p className="my-4 text-muted-foreground">
          Application foundation ready
        </p>
        {isConfigured() && (
          <a className="action" href="/login">
            Sign in
          </a>
        )}
      </section>
    </main>
  );
}
