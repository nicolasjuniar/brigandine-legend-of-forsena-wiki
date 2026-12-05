"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { classes, items, knights, monsters, nations, quests, spells } from "@/lib/data";
import { allNavItems } from "@/lib/navigation";
import { Icon } from "@/components/Icon";

type Result = { title: string; subtitle: string; href: string; group: string };

const index: Result[] = [
  ...allNavItems.map((n) => ({ title: n.label, subtitle: "Wiki page", href: n.href, group: "Pages" })),
  ...nations.map((n) => ({ title: n.name, subtitle: `Nation · ${n.ruler}`, href: `/nations/${n.slug}`, group: "Nations" })),
  ...knights.map((k) => ({ title: k.name, subtitle: `${k.startingClass} · ${k.nation}`, href: `/knights/${k.slug}`, group: "Rune Knights" })),
  ...classes.map((c) => ({ title: c.name, subtitle: `${c.gender} · Tier ${c.tier}`, href: `/classes/${c.slug}`, group: "Classes" })),
  ...monsters.map((m) => ({ title: m.name, subtitle: `${m.family} · Rune ${m.runeCost ?? "?"}`, href: `/monsters/${m.slug}`, group: "Monsters" })),
  ...spells.map((s) => ({ title: s.name, subtitle: `${s.element} magic · ${s.mp ?? "?"} MP`, href: "/magic", group: "Magic" })),
  ...items.map((i) => ({ title: i.name, subtitle: `${i.category} · ${i.effect}`, href: "/items", group: "Items" })),
  ...quests.map((q) => ({ title: q.name, subtitle: q.reward, href: "/quests", group: "Quests" })),
];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 8);
    const terms = q.split(/\s+/);
    return index
      .filter((r) => terms.every((t) => `${r.title} ${r.subtitle} ${r.group}`.toLowerCase().includes(t)))
      .slice(0, 18);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div
        className="codex-panel w-full max-w-2xl overflow-hidden shadow-2xl shadow-black/60"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-amber-200/15 px-4">
          <Icon name="search" className="h-5 w-5 text-amber-300/70" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search knights, monsters, items, spells…"
            className="w-full bg-transparent py-4 text-sm text-parchment placeholder:text-parchment-dim/50 focus:outline-none"
          />
          <button onClick={onClose} className="rounded p-1 text-parchment-dim hover:text-parchment" aria-label="Close search">
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>
        <div className="scrollbar-codex max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-parchment-dim">No entries found.</p>
          )}
          {results.map((r, i) => (
            <button
              key={`${r.group}-${r.title}-${i}`}
              onClick={() => { router.push(r.href); onClose(); }}
              className="flex w-full items-center justify-between gap-4 rounded-md px-3 py-2.5 text-left hover:bg-amber-200/10"
            >
              <span>
                <span className="block text-sm text-parchment">{r.title}</span>
                <span className="block truncate text-xs text-parchment-dim">{r.subtitle}</span>
              </span>
              <span className="tag shrink-0">{r.group}</span>
            </button>
          ))}
        </div>
        <div className="border-t border-amber-200/10 px-4 py-2 text-[11px] text-parchment-dim">
          Press <kbd className="rounded border border-white/15 px-1">Esc</kbd> to close · Search is local, no data leaves your browser.
        </div>
      </div>
    </div>
  );
}
