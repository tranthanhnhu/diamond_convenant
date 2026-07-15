"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Coins } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlowBackground, GridBackground } from "@/components/ui/GlowBackground";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <GridBackground />
      <GlowBackground variant="dual" />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col items-start gap-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            Microkernel AI Agent
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          >
            Spend the least
            <br />
            that still{" "}
            <span className="text-gradient-violet">succeeds.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-xl text-pretty text-lg text-muted"
          >
            Covenant works under a budget and a contract. It routes every turn to the
            cheapest capable model, verifies the result, and proves what it saved —
            across CLI, Web UI, and chat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Button href="/docs/quickstart" size="lg">
              Install Covenant
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/#router" size="lg" variant="secondary">
              See how it works
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-faint"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-mint" />
              Contract-bound turns
            </span>
            <span className="inline-flex items-center gap-2">
              <Coins className="h-4 w-4 text-mint" />
              Cost-per-success tracking
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
