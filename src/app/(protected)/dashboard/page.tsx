import { Brand } from "@/components/branding/brand";
import { LogoutButton } from "@/components/auth/logout-button";
import { requireUser } from "@/server/auth/identity";
export default async function Dashboard() {
  await requireUser();
  return (
    <main>
      <section className="panel text-center">
        <Brand />
        <h2 className="my-6 text-xl font-semibold">You’re signed in.</h2>
        <LogoutButton />
      </section>
    </main>
  );
}
