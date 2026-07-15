import {
  FileArchive,
  BrainCircuit,
  ShieldHalf,
  Boxes,
  Database,
  Search,
  Cpu,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  {
    icon: FileArchive,
    title: "Tool-result compression",
    body: "Large outputs stay useful without flooding context. Full results remain on disk.",
  },
  {
    icon: BrainCircuit,
    title: "Personal memory",
    body: "Facts, notes, and task traces return through local keyword and semantic search.",
  },
  {
    icon: ShieldHalf,
    title: "Layered sandbox",
    body: "File, shell, web, git, and media tools run behind policy and approval layers.",
  },
  {
    icon: Boxes,
    title: "Meta-skills",
    body: "Package recurring work as reusable, composable routines loaded only when needed.",
  },
  {
    icon: Database,
    title: "Durable sessions",
    body: "Transcripts, summaries, artifacts, cost, and replay data persist across restarts.",
  },
  {
    icon: Search,
    title: "Built-in web search",
    body: "Bring fresh external context into any turn through a configured search provider.",
  },
  {
    icon: Cpu,
    title: "On-device embeddings",
    body: "Local ONNX embeddings power semantic recall without sending memory to a remote model.",
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="relative scroll-mt-24 py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Capabilities"
          title="Built for long-running usefulness."
          description="Memory persists, tools stay controlled, and context remains focused across extended workstreams."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 0.06} className="card card-hover group">
              <it.icon className="h-6 w-6 text-violet transition-colors group-hover:text-mint" />
              <h3 className="mt-4 text-base font-semibold text-ink">{it.title}</h3>
              <p className="mt-2 text-sm text-muted">{it.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
