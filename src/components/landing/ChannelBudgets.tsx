import { Send, Slack, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowBackground } from "@/components/ui/GlowBackground";

const channels = [
  {
    icon: Send,
    name: "Telegram · personal",
    budget: "$2 / day",
    policy: "Auto-approve low-risk shell",
    tone: "text-violet-300",
  },
  {
    icon: Slack,
    name: "Slack · team",
    budget: "$20 / day",
    policy: "Dangerous tools need approval",
    tone: "text-mint",
  },
  {
    icon: Clock,
    name: "Cron · overnight",
    budget: "R0–R1 only",
    policy: "No web, no writes outside workspace",
    tone: "text-violet-300",
  },
];

export function ChannelBudgets() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-surface/20 py-24">
      <GlowBackground variant="mint" />
      <div className="container-page">
        <SectionHeading
          eyebrow="Channel Budgets"
          title="Every place your agent lives gets its own limits."
          description="Set a spend ceiling, a tier range, and an approval posture per channel. A personal chat and a shared team workspace should never share the same risk."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08} className="card card-hover">
              <div className="flex items-center gap-2">
                <c.icon className={`h-5 w-5 ${c.tone}`} />
                <span className="text-sm font-medium text-ink">{c.name}</span>
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-wide text-faint">Budget</span>
                <span className="font-mono text-lg font-semibold text-ink">{c.budget}</span>
              </div>
              <div className="mt-3 border-t border-line pt-3 text-sm text-muted">{c.policy}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
