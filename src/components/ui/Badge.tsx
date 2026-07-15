import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "violet" | "mint" | "neutral";
  className?: string;
};

const variants = {
  violet: "border-violet/30 bg-violet/10 text-violet-200",
  mint: "border-mint/30 bg-mint/10 text-mint-light",
  neutral: "border-line bg-surface text-muted",
};

export function Badge({ children, variant = "violet", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
