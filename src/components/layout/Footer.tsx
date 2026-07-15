import Link from "next/link";
import { LogoWordmark } from "@/components/ui/Logo";
import { siteConfig } from "@/lib/utils";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#router", label: "Router" },
      { href: "/#contracts", label: "Outcome Contracts" },
      { href: "/#cost", label: "Cost & Receipts" },
      { href: "/#capabilities", label: "Capabilities" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/docs", label: "Docs" },
      { href: "/docs/quickstart", label: "Quickstart" },
      { href: "/docs/cli-reference", label: "CLI Reference" },
      { href: siteConfig.github, label: "GitHub" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#team", label: "Team" },
      { href: "/docs/troubleshooting", label: "Support" },
      { href: "/docs/glossary", label: "Glossary" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="flex flex-col gap-4">
            <LogoWordmark />
            <p className="max-w-xs text-sm text-muted">
              The agent that works under a budget and a contract. A token-efficient
              runtime with on-device routing.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-faint">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm link-muted">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-sm text-faint sm:flex-row">
          <p>Apache-2.0 licensed · © {new Date().getFullYear()} Covenant</p>
          <p className="font-mono text-xs">Spend the least that still succeeds.</p>
        </div>
      </div>
    </footer>
  );
}
