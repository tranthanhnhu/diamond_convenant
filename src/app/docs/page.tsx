import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { docsNav } from "@/lib/docs-nav";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Covenant documentation — install, configure, run, and understand routing, contracts, cost, memory, tools, and channels.",
};

export default function DocsIndexPage() {
  return (
    <div className="max-w-4xl">
      <p className="text-sm font-medium uppercase tracking-[0.16em] text-violet-300">Docs</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">Documentation</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Everything you need to install, run, and get the most out of Covenant. Start with the
        quickstart, then explore routing, outcome contracts, and cost receipts.
      </p>

      <div className="mt-12 flex flex-col gap-10">
        {docsNav.map((group) => (
          <section key={group.title}>
            <h2 className="text-lg font-semibold text-ink">{group.title}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <Link
                  key={item.slug}
                  href={`/docs/${item.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-line bg-surface/40 px-4 py-3.5 transition-colors hover:border-violet/40 hover:bg-surface-2"
                >
                  <span className="text-sm font-medium text-ink">{item.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-faint transition-colors group-hover:text-violet-200" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
