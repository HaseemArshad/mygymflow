// defines the homepage
export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center py-4">
      <section
        aria-labelledby="name"
        className="w-full max-w-md rounded-2xl border border-border bg-card px-4 py-12 text-center sm:px-8"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 64 48"
          className="mx-auto mb-6 h-12 w-16 fill-none stroke-primary"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 26h12L26 6l11 36 9-22 4 6h10" />
        </svg>
        <h1
          id="name"
          className="text-4xl font-semibold tracking-tight sm:text-5xl"
        >
          MyGymFlow
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Application foundation ready
        </p>
      </section>
    </main>
  );
}
