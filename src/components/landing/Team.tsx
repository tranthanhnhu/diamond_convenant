import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Team() {
  return (
    <section id="team" className="relative scroll-mt-24 py-24">
      <div className="container-page">
        <div className="grid items-center gap-10 rounded-3xl border border-line bg-surface/40 p-8 md:grid-cols-2 md:p-12">
          <div>
            <SectionHeading
              eyebrow="The team behind the runtime"
              title="Builders, not a brand deck."
              description="A small crew ships Covenant end to end: routing, contracts, memory, sandbox, and the surfaces you run it through."
            />
          </div>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: "Routing", v: "On-device tiering" },
                { k: "Contracts", v: "Budget-bound turns" },
                { k: "Memory", v: "Local semantic recall" },
                { k: "Sandbox", v: "Layered policy" },
              ].map((c) => (
                <div key={c.k} className="rounded-2xl border border-line bg-base/50 p-5">
                  <div className="text-sm font-medium text-ink">{c.k}</div>
                  <div className="mt-1 text-sm text-muted">{c.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
