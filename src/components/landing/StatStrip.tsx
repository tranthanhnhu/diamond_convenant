import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { value: "3 surfaces", label: "CLI, Web UI, and chat on one runtime" },
  { value: "20+ providers", label: "Switch backends without code changes" },
  { value: "On-device", label: "Routing and embeddings stay local" },
];

export function StatStrip() {
  return (
    <section className="border-y border-line bg-surface/30">
      <div className="container-page grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {stats.map((s, i) => (
          <Reveal key={s.value} delay={i * 0.08} className="px-2 py-8 md:px-8">
            <div className="font-mono text-xl font-semibold text-ink">{s.value}</div>
            <p className="mt-1.5 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
