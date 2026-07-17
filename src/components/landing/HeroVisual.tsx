"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[460px]"
    >
      <div className="overflow-hidden rounded-[2rem] border border-line bg-surface/40 p-2 shadow-glow backdrop-blur-sm">
        <Image
          src="/images/hero.png"
          alt="Covenant hero: contract core with budget rings, tier nodes R0–R3, savings and verification chips"
          width={920}
          height={1227}
          className="h-auto w-full rounded-[1.5rem]"
          priority
        />
      </div>
    </motion.div>
  );
}
