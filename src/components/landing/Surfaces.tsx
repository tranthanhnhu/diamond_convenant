import Image from "next/image";
import { Terminal, LayoutDashboard, MessagesSquare } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Surfaces() {
  return (
    <section id="surfaces" className="relative scroll-mt-24 border-y border-line bg-surface/20 py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="One runtime"
          title="Three ways in."
          description="CLI, Web UI, and chat share the same gateway, memory, tools, approvals, and usage accounting. Learn it once; it behaves the same everywhere."
        />

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-2">
          <Reveal className="card">
            <div className="flex items-center gap-2 text-sm font-medium text-ink">
              <Terminal className="h-5 w-5 text-violet" />
              The CLI you already live in
            </div>
            <p className="mt-2 text-sm text-muted">
              Configure a provider, start the gateway, and run full agent turns from the shell.
            </p>
            <div className="mt-5 overflow-hidden rounded-xl border border-line bg-[#0c0d13]">
              <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
                <code>
                  <span className="text-faint"># configure a provider once</span>
                  {"\n"}
                  <span className="text-mint">$</span> covenant onboard{"\n"}
                  <span className="text-faint"># start the local gateway</span>
                  {"\n"}
                  <span className="text-mint">$</span> covenant gateway run{"\n"}
                  <span className="text-violet-300">✓</span> gateway live on 127.0.0.1:18791{"\n"}
                  <span className="text-violet-300">✓</span> router: recommended (on-device){"\n"}
                  <span className="text-violet-300">✓</span> memory + embeddings ready
                  <span className="animate-pulse text-mint">▌</span>
                </code>
              </pre>
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.06} className="card card-hover">
              <LayoutDashboard className="h-6 w-6 text-violet" />
              <h3 className="mt-4 text-base font-semibold text-ink">Web UI</h3>
              <p className="mt-2 text-sm text-muted">
                Run sessions, review approvals, publish artifacts, watch budgets, and inspect
                replay data from a local control console.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="card card-hover">
              <MessagesSquare className="h-6 w-6 text-violet" />
              <h3 className="mt-4 text-base font-semibold text-ink">Chat channels</h3>
              <p className="mt-2 text-sm text-muted">
                Bring the same runtime into Telegram, Slack, Discord, Matrix, and more — each
                with its own budget and approval posture.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15} className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface/50 p-2 shadow-card">
          <Image
            src="/images/architecture.png"
            alt="Covenant architecture: clients connect to gateway, then router and sandboxed tools"
            width={960}
            height={600}
            className="h-auto w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
