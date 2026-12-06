"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navGroups } from "@/lib/navigation";
import { Icon } from "@/components/Icon";
import { SearchDialog } from "@/components/SearchDialog";
import { ThemeToggle } from "@/components/ThemeToggle";

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-amber-200/12 bg-ink-950/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-4 lg:px-6">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-md p-2 text-parchment-dim hover:bg-white/5 hover:text-parchment lg:hidden"
            aria-label="Toggle navigation"
          >
            <Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" />
          </button>

          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-amber-300/35 bg-amber-300/10 text-gold-bright">
              <Icon name="shield" className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-semibold tracking-wide text-parchment sm:text-lg">
                Forsena Codex
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.22em] text-parchment-dim sm:block">
                Brigandine: The Legend of Forsena
              </span>
            </span>
          </Link>

          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-md border border-amber-200/15 bg-white/[0.03] px-3 py-2 text-xs text-parchment-dim transition hover:border-amber-300/40 hover:text-parchment"
            >
              <Icon name="search" className="h-4 w-4" />
              <span className="hidden sm:inline">Search the codex</span>
              <kbd className="hidden rounded border border-white/15 px-1 text-[10px] sm:inline">⌘K</kbd>
            </button>
            {process.env.NEXT_PUBLIC_REPO_URL && (
              <a
                href={process.env.NEXT_PUBLIC_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-md p-2 text-parchment-dim transition hover:bg-white/5 hover:text-parchment sm:block"
                aria-label="Project repository"
                title="Project repository"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-amber-200/10 bg-ink-900 px-4 py-3 lg:hidden">
            {navGroups.map((group) => (
              <div key={group.title} className="mb-3">
                <p className="mb-1 px-2 text-[10px] uppercase tracking-[0.2em] text-gold/70">{group.title}</p>
                <div className="grid grid-cols-2 gap-1">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="rounded px-2 py-2 text-sm text-parchment/85 hover:bg-white/5"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        )}
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
