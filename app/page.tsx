export default function Home() {
  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-wide text-black/60 dark:text-white/60">
          Network-Aware Container Orchestration
        </p>
        <h1 className="text-4xl font-bold tracking-tight">
          Okube: Informational App Boilerplate
        </h1>
        <p className="max-w-3xl text-lg text-black/70 dark:text-white/70">
          This starter app introduces your orchestrator and explains how it
          improves scheduling, service connectivity, and resilience in
          containerized environments.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-lg border border-black/10 p-4 dark:border-white/20">
          <h2 className="mb-2 text-lg font-semibold">Smart Placement</h2>
          <p className="text-sm text-black/70 dark:text-white/70">
            Schedule workloads based on network topology and traffic patterns.
          </p>
        </article>
        <article className="rounded-lg border border-black/10 p-4 dark:border-white/20">
          <h2 className="mb-2 text-lg font-semibold">Latency Visibility</h2>
          <p className="text-sm text-black/70 dark:text-white/70">
            Track service-to-service latency signals for better routing choices.
          </p>
        </article>
        <article className="rounded-lg border border-black/10 p-4 dark:border-white/20">
          <h2 className="mb-2 text-lg font-semibold">Resilience</h2>
          <p className="text-sm text-black/70 dark:text-white/70">
            Adapt automatically to changing network conditions and node health.
          </p>
        </article>
      </div>
    </section>
  );
}
