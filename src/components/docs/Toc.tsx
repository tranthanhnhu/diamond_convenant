"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/docs";
import { cn } from "@/lib/utils";

export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    if (items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 1 },
    );

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <div className="sticky top-24">
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-faint">
        On this page
      </h4>
      <ul className="flex flex-col gap-2 border-l border-line">
        {items.map((item) => (
          <li key={item.id} style={{ paddingLeft: item.level === 3 ? 16 : 0 }}>
            <a
              href={`#${item.id}`}
              className={cn(
                "-ml-px block border-l-2 pl-3 text-sm transition-colors",
                active === item.id
                  ? "border-violet text-violet-200"
                  : "border-transparent text-faint hover:text-muted",
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
