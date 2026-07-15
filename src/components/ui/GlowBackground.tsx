import { cn } from "@/lib/utils";

type GlowBackgroundProps = {
  className?: string;
  variant?: "violet" | "mint" | "dual";
};

export function GlowBackground({ className, variant = "violet" }: GlowBackgroundProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      {(variant === "violet" || variant === "dual") && (
        <div className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-violet/20 blur-[120px]" />
      )}
      {(variant === "mint" || variant === "dual") && (
        <div className="absolute bottom-0 right-0 h-[320px] w-[520px] rounded-full bg-mint/10 blur-[120px]" />
      )}
    </div>
  );
}

export function GridBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 bg-grid-fade bg-[length:100%_100%,40px_40px,40px_40px]",
        className,
      )}
    />
  );
}
