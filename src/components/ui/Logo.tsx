import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/mark.png"
      alt=""
      width={48}
      height={48}
      className={cn("h-8 w-8 rounded-lg", className)}
      aria-hidden
      priority
    />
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

export function LogoLong({ className }: { className?: string }) {
  return (
    <Image
      src="/images/logo-long.png"
      alt="Covenant"
      width={320}
      height={80}
      className={cn("h-8 w-auto", className)}
      priority
    />
  );
}
