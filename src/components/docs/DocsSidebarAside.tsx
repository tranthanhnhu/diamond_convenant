"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { SearchDialog } from "./SearchDialog";

export function DocsSidebarAside() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile trigger bar */}
      <div className="mb-6 flex items-center gap-3 lg:hidden">
        <button
          onClick={() => setOpen(true)}
          className="flex h-10 items-center gap-2 rounded-lg border border-line bg-surface/60 px-3 text-sm text-muted"
        >
          <Menu className="h-4 w-4" />
          Menu
        </button>
        <div className="flex-1">
          <SearchDialog />
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
          <div className="mb-5">
            <SearchDialog />
          </div>
          <Sidebar />
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-[82%] max-w-xs overflow-y-auto border-r border-line bg-base p-5">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Documentation</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5 text-muted" />
              </button>
            </div>
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
