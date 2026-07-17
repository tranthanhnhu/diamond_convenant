import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Lifecycle() {
  return (
    <section className="relative border-y border-line bg-surface/20 py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Turn flow"
          title="Every message earns a receipt."
          description="From the first user message to the final reply, Covenant routes, verifies, runs tools in the sandbox, and closes the loop with a cost receipt."
        />
        <Reveal className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface/50 p-2 shadow-card">
          <Image
            src="/images/lifecycle.png"
            alt="Covenant message lifecycle: User through Channel, Gateway, Agent, Router, Verify, Tools, Receipt, then Reply"
            width={1024}
            height={576}
            className="h-auto w-full"
            priority={false}
          />
        </Reveal>
      </div>
    </section>
  );
}
