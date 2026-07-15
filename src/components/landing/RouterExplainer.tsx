import { MessageSquare, Radio, Scale, CheckCircle2, Layers, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: MessageSquare,
    title: "Read the message",
    body: "The full turn is classified by difficulty, risk, context, and intent.",
  },
  {
    icon: Radio,
    title: "Extract signals",
    body: "Local rules flag debug work, strict formats, long context, and agentic tasks.",
  },
  {
    icon: Scale,
    title: "Judge the tier",
    body: "A small on-device model picks the lowest tier that can finish the work.",
  },
  {
    icon: CheckCircle2,
    title: "Verify, then escalate",
    body: "The cheap answer is checked. Only failures climb to a pricier model.",
  },
  {
    icon: Layers,
    title: "Run the model",
    body: "The chosen tier maps to a concrete provider profile for that turn.",
  },
];

const tiers = [
  { id: "R0", name: "Trivial", body: "Greetings and one-liners" },
  { id: "R1", name: "Simple", body: "Routine edits and focused tasks" },
  { id: "R2", name: "Hard", body: "Refactors and non-trivial debugging" },
  { id: "R3", name: "Critical", body: "Production and cross-service work" },
];

const guardrails = [
  {
    title: "Anti-downgrade",
    body: "Recent higher-tier turns stay warm, protecting continuity and cache reuse.",
  },
  {
    title: "Sticky tier",
    body: "Short follow-ups inherit the active workstream instead of dropping context.",
  },
  {
    title: "Complaint up",
    body: "A failed answer raises the next turn instead of repeating the same attempt.",
  },
];

export function RouterExplainer() {
  return (
    <section id="router" className="relative scroll-mt-24 py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Covenant Router"
          title="Every turn earns the right model."
          description="A local signal pass and a small judge model choose the cheapest capable tier before execution starts — then verify the result before spending more."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="card card-hover">
              <s.icon className="h-6 w-6 text-violet" />
              <h3 className="mt-4 text-base font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-4">
          {tiers.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.06} className="relative overflow-hidden rounded-2xl border border-line bg-surface/50 p-5">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-lg font-semibold text-violet-300">{t.id}</span>
                <span className="text-sm font-medium text-ink">{t.name}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{t.body}</p>
              <div
                className="mt-4 h-1 rounded-full bg-gradient-to-r from-violet-700 to-violet-300"
                style={{ width: `${35 + i * 20}%` }}
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <Reveal>
            <h3 className="flex items-center gap-2 text-xl font-semibold text-ink">
              <TrendingUp className="h-5 w-5 text-mint" />
              Guardrails keep routing stable.
            </h3>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {guardrails.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.06} className="card">
                <h4 className="text-base font-semibold text-ink">{g.title}</h4>
                <p className="mt-2 text-sm text-muted">{g.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
