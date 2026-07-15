import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { GlowBackground, GridBackground } from "@/components/ui/GlowBackground";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-28">
      <GridBackground />
      <GlowBackground variant="dual" />
      <div className="container-page">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 className="text-balance text-4xl font-semibold text-gradient sm:text-5xl">
            Run more. Spend less.
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-lg text-muted">
            Route each turn to the lowest-cost model that can complete it reliably — under a
            contract you set.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/docs/quickstart" size="lg">
              Install Covenant
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/docs" size="lg" variant="secondary">
              Read the docs
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
