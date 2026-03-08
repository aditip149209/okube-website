const features = [
  "Network-topology-aware scheduling",
  "Real-time latency and bandwidth insights",
  "Policy-based routing for service communication",
  "Failure-aware workload rebalancing",
];

export default function FeaturesPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Features</h1>
      <p className="text-black/75 dark:text-white/75">
        A simple list of core capabilities for your orchestrator MVP.
      </p>
      <ul className="list-inside list-disc space-y-2 text-black/80 dark:text-white/80">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </section>
  );
}
