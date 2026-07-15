"use client";

import { motion } from "framer-motion";
import { Check, Coins } from "lucide-react";

const tiers = [
  { label: "R0", angle: -60 },
  { label: "R1", angle: 30 },
  { label: "R2", angle: 120 },
  { label: "R3", angle: 210 },
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      {/* Placeholder note: replace with generated hero art (see WEB/IMAGE_PROMPTS.md). */}
      <div className="absolute inset-0 rounded-[2rem] border border-line bg-surface/40 backdrop-blur-sm" />

      {/* Concentric budget rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-[78%] w-[78%]">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border border-violet/20"
              style={{ inset: `${i * 12}%` }}
              animate={{ rotate: 360 }}
              transition={{ duration: 40 + i * 14, repeat: Infinity, ease: "linear" }}
            />
          ))}

          {/* Budget meter arc */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="100" cy="100" r="92" fill="none" stroke="#23252F" strokeWidth="3" />
            <motion.circle
              cx="100"
              cy="100"
              r="92"
              fill="none"
              stroke="#3FE0C5"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="578"
              initial={{ strokeDashoffset: 578 }}
              animate={{ strokeDashoffset: 200 }}
              transition={{ duration: 1.6, delay: 0.4, ease: "easeOut" }}
            />
          </svg>

          {/* Core */}
          <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-violet/40 bg-gradient-to-br from-violet-500 to-violet-700 shadow-glow">
            <span className="font-mono text-xs font-semibold text-white/90">contract</span>
          </div>

          {/* Orbiting tier nodes */}
          {tiers.map((t, i) => {
            const rad = (t.angle * Math.PI) / 180;
            const radius = 46;
            const x = 50 + radius * Math.cos(rad);
            const y = 50 + radius * Math.sin(rad);
            return (
              <motion.div
                key={t.label}
                className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-base/90 font-mono text-xs text-violet-200 shadow-glow-sm"
                style={{ left: `${x}%`, top: `${y}%` }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
              >
                {t.label}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating savings chip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute -left-2 bottom-8 flex items-center gap-2 rounded-2xl border border-mint/30 bg-base/90 px-3.5 py-2.5 shadow-glow-mint backdrop-blur"
      >
        <Coins className="h-4 w-4 text-mint" />
        <div className="leading-tight">
          <div className="font-mono text-sm font-semibold text-mint">$47 saved</div>
          <div className="text-[11px] text-faint">this week</div>
        </div>
      </motion.div>

      {/* Floating verify chip */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute -right-1 top-8 flex items-center gap-2 rounded-2xl border border-violet/30 bg-base/90 px-3.5 py-2.5 shadow-glow-sm backdrop-blur"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint/15">
          <Check className="h-3.5 w-3.5 text-mint" />
        </span>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-ink">Verified</div>
          <div className="text-[11px] text-faint">tests passed</div>
        </div>
      </motion.div>
    </div>
  );
}
