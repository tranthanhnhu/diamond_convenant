import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const providers = [
  "OpenRouter",
  "OpenAI",
  "Anthropic",
  "Gemini",
  "DeepSeek",
  "DashScope",
  "Ollama",
  "Qwen",
  "MiniMax",
  "Mistral",
  "Groq",
  "LM Studio",
];

export function Providers() {
  return (
    <section className="relative py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Providers"
          title="One schema. Every provider."
          description="Point Covenant at the backend that fits the work. Switching never requires application code changes."
        />
      </div>

      <Reveal className="relative mt-14 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-base to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-base to-transparent" />
        <div className="flex w-max animate-marquee gap-4">
          {[...providers, ...providers].map((p, i) => (
            <div
              key={`${p}-${i}`}
              className="flex h-14 items-center whitespace-nowrap rounded-xl border border-line bg-surface/50 px-6 font-mono text-sm text-muted"
            >
              {p}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
