import Image from "next/image";
import { Target, Wallet, FileCheck, OctagonAlert } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowBackground } from "@/components/ui/GlowBackground";

const clauses = [
  {
    icon: Target,
    title: "Goal",
    body: "Define what done means — tests green, file written, or user-confirmed.",
  },
  {
    icon: Wallet,
    title: "Budget cap",
    body: "Set a hard ceiling on cost, wall-clock time, and tool rounds per task.",
  },
  {
    icon: FileCheck,
    title: "Evidence",
    body: "Require proof: logs, artifacts, screenshots, or a passing check.",
  },
  {
    icon: OctagonAlert,
    title: "Stop or escalate",
    body: "Covenant halts or asks before it ever breaks the contract you set.",
  },
];

export function OutcomeContracts() {
  return (
    <section id="contracts" className="relative scroll-mt-24 overflow-hidden py-24">
      <GlowBackground variant="violet" />
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Outcome Contracts"
            title="Work is bound to a contract, not a hope."
            description="Before a task runs, Covenant agrees to a goal, a budget, and the evidence it must produce. If the work threatens any of those limits, it stops or escalates — no silent overspend."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {clauses.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06} className="card card-hover">
                <c.icon className="h-6 w-6 text-violet" />
                <h3 className="mt-4 text-base font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm text-muted">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="relative">
          <div className="pointer-events-none absolute -right-4 -top-8 hidden w-32 opacity-90 lg:block">
            <Image
              src="/images/spot-contract.png"
              alt=""
              width={256}
              height={256}
              className="h-auto w-full"
              aria-hidden
            />
          </div>
          <div className="rounded-2xl border border-line bg-surface/60 p-1.5 shadow-card">
            <div className="rounded-xl bg-[#0c0d13] p-5">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="font-mono text-xs text-faint">contract.toml</span>
                <span className="rounded-full border border-mint/30 bg-mint/10 px-2 py-0.5 text-[11px] font-medium text-mint">
                  active
                </span>
              </div>
              <pre className="mt-4 overflow-x-auto font-mono text-[13px] leading-relaxed text-ink">
                <code>{`[contract]
goal      = "tests pass in ./api"
done_when = "pytest -q exits 0"

[budget]
max_usd    = 0.25
max_rounds = 8
max_minutes = 4

[evidence]
require = ["test_log", "diff"]

[on_breach]
action = "escalate"  # stop | escalate | ask`}</code>
              </pre>
              <div className="mt-4 flex items-center justify-between rounded-lg border border-line bg-base/60 px-3 py-2.5">
                <span className="text-xs text-muted">Spend so far</span>
                <span className="font-mono text-sm text-mint">$0.08 / $0.25</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
