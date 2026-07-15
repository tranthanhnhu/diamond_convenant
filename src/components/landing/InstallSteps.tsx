import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Install uv",
    body: "Covenant installs into an isolated tool environment and manages its own Python.",
    code: `curl -LsSf https://astral.sh/uv/install.sh | sh
. "$HOME/.local/bin/env"`,
  },
  {
    n: "02",
    title: "Install Covenant",
    body: "Pull the recommended profile — router plus the on-device memory stack.",
    code: `uv tool install --python 3.12 \\
  "covenant[recommended]"`,
  },
  {
    n: "03",
    title: "Connect a provider",
    body: "Run the onboarding wizard to pick a backend and set your key.",
    code: `covenant onboard
# non-interactive:
covenant onboard --provider openrouter \\
  --api-key-env OPENROUTER_API_KEY`,
  },
  {
    n: "04",
    title: "Run the gateway",
    body: "Start the shared runtime, then open the local control console.",
    code: `covenant gateway run
# → http://127.0.0.1:18791/control/`,
  },
  {
    n: "05",
    title: "Run your first turn",
    body: "Chat interactively, or fire a single one-shot turn under a budget.",
    code: `covenant chat
# or one-shot:
covenant agent -m "Summarize the README here"`,
  },
];

export function InstallSteps() {
  return (
    <section id="install" className="relative scroll-mt-24 border-t border-line bg-surface/20 py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Install"
          title="Running in minutes."
          description="Windows, macOS, and Linux use the same setup path."
        />

        <div className="mt-14 grid gap-4">
          {steps.map((s, i) => (
            <Reveal
              key={s.n}
              delay={i * 0.05}
              className="grid gap-5 rounded-2xl border border-line bg-surface/50 p-6 md:grid-cols-[0.9fr_1.1fr] md:items-center"
            >
              <div className="flex items-start gap-4">
                <span className="font-mono text-sm font-semibold text-violet-400">{s.n}</span>
                <div>
                  <h3 className="text-base font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{s.body}</p>
                </div>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-line bg-[#0c0d13] p-4 font-mono text-[13px] leading-relaxed text-ink">
                <code>{s.code}</code>
              </pre>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <Button href="/docs/quickstart" size="lg">
            Full install guide
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
