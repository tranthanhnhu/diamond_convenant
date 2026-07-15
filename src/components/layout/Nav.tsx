"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Github } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoWordmark } from "@/components/ui/Logo";
import { cn, siteConfig } from "@/lib/utils";

const links = [
  { href: "/#router", label: "Router" },
  { href: "/#contracts", label: "Contracts" },
  { href: "/#surfaces", label: "Surfaces" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#install", label: "Install" },
  { href: "/#team", label: "Team" },
  { href: "/docs", label: "Docs" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={cn(
          "flex w-full max-w-content items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-300",
          scrolled
            ? "border-line bg-base/80 shadow-glow-sm backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <Link href="/" className="shrink-0" aria-label="Covenant home">
          <LogoWordmark />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            <Github className="h-4 w-4" />
          </a>
          <Button href="/docs/quickstart" size="sm">
            Install Covenant
          </Button>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-full text-ink md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="absolute left-4 right-4 top-[72px] rounded-2xl border border-line bg-base/95 p-3 shadow-glow-sm backdrop-blur-xl md:hidden">
          <div className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-muted transition-colors hover:bg-surface hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 px-1">
              <Button href="/docs/quickstart" size="sm" className="w-full">
                Install Covenant
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
