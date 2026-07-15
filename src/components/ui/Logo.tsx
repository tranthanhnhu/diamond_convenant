import { cn } from "@/lib/utils";

/**
 * Brand mark rendered inline as SVG so the site works before the real
 * generated art is dropped in. A "covenant seal": two interlocking nodes
 * bound by a ring — a bond/agreement motif in violet + mint.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={cn("h-8 w-8", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="cov-g" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9375FF" />
          <stop offset="1" stopColor="#6039F5" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="20" stroke="url(#cov-g)" strokeWidth="2.5" opacity="0.5" />
      <path
        d="M18 15c-5 1.6-8 5.7-8 9.6 0 4.8 4.3 8.4 9.5 8.4"
        stroke="#3FE0C5"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M30 33c5-1.6 8-5.7 8-9.6C38 18.6 33.7 15 28.5 15"
        stroke="url(#cov-g)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="4.5" fill="url(#cov-g)" />
    </svg>
  );
}

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-lg font-semibold tracking-tight text-ink">Covenant</span>
    </span>
  );
}
