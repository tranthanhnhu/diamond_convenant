import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Receipt, PiggyBank, Gauge } from "lucide-react";

const metrics = [
  { icon: PiggyBank, value: "$47", label: "saved this week", sub: "vs. always using the top tier" },
  { icon: Gauge, value: "91%", label: "success rate", sub: "tasks that met their contract" },
  { icon: Receipt, value: "$0.08", label: "per success", sub: "average cost of a completed task" },
];

export function CostSuccess() {
  return (
    <section id="cost" className="relative scroll-mt-24 py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Cost-per-Success"
          title="Not just tokens. Proof of value."
          description="Covenant measures what a task actually costs to complete — and gives you a receipt for every run, so savings are something you can show, not just claim."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08} className="card relative text-center">
              {i === 1 && (
                <div className="pointer-events-none absolute -right-3 -top-3 hidden h-16 w-16 opacity-80 md:block">
                  <Image
                    src="/images/spot-dial.png"
                    alt=""
                    width={64}
                    height={64}
                    className="h-full w-full object-contain"
                    aria-hidden
                  />
                </div>
              )}
              <m.icon className="mx-auto h-7 w-7 text-mint" />
              <div className="mt-4 font-mono text-4xl font-semibold text-mint">{m.value}</div>
              <div className="mt-1 text-sm font-medium text-ink">{m.label}</div>
              <div className="mt-1 text-xs text-faint">{m.sub}</div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="relative mx-auto mt-8 max-w-2xl">
          <div className="pointer-events-none absolute -left-6 top-1/2 hidden w-28 -translate-y-1/2 opacity-80 lg:block">
            <Image
              src="/images/spot-receipt.png"
              alt=""
              width={224}
              height={224}
              className="h-auto w-full"
              aria-hidden
            />
          </div>
          <div className="rounded-2xl border border-line bg-surface/60 p-1.5 shadow-card">
            <div className="rounded-xl bg-[#0c0d13] p-5 font-mono text-[13px] leading-relaxed">
              <div className="flex items-center justify-between border-b border-line pb-3 text-faint">
                <span>receipt · session 4f2a</span>
                <span className="text-mint">PASSED</span>
              </div>
              <div className="mt-3 space-y-1.5 text-muted">
                <div className="flex justify-between"><span>router · R1 (verify)</span><span className="text-ink">$0.012</span></div>
                <div className="flex justify-between"><span>escalation · R2</span><span className="text-ink">$0.061</span></div>
                <div className="flex justify-between"><span>tools · 5 calls</span><span className="text-ink">$0.007</span></div>
                <div className="mt-2 flex justify-between border-t border-line pt-2 text-ink">
                  <span>total</span><span className="text-mint">$0.080</span>
                </div>
                <div className="flex justify-between text-faint">
                  <span>saved vs. top tier</span><span className="text-mint">$0.41</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
