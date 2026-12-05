"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export type BrowseEntry = {
  title: string;
  subtitle?: string;
  href: string;
  tags?: string[];
  searchText?: string;
};

export function BrowseGrid({ entries, placeholder = "Filter entries…" }: { entries: BrowseEntry[]; placeholder?: string }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");

  const tags = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => e.tags?.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      const tagOk = tag === "All" || e.tags?.includes(tag);
      const qOk = !q || (e.searchText ?? `${e.title} ${e.subtitle ?? ""} ${e.tags?.join(" ") ?? ""}`).toLowerCase().includes(q);
      return tagOk && qOk;
    });
  }, [entries, query, tag]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3">
        <div className="relative max-w-md">
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-parchment-dim" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-md border border-amber-200/15 bg-white/[0.03] py-2.5 pl-9 pr-3 text-sm placeholder:text-parchment-dim/60 focus:border-amber-300/40 focus:outline-none"
          />
        </div>
        {tags.length > 1 && (
          <div className="scrollbar-codex flex flex-wrap gap-1.5 overflow-x-auto pb-1">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setTag(t)}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  tag === t
                    ? "border-amber-300/50 bg-amber-300/15 text-gold-bright"
                    : "border-white/10 text-parchment-dim hover:border-amber-300/30 hover:text-parchment"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
        <p className="text-xs text-parchment-dim">{filtered.length} of {entries.length} entries</p>
      </div>

      {filtered.length === 0 ? (
        <p className="codex-panel p-8 text-center text-sm text-parchment-dim">No entries match your filters.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((e, i) => (
            <Link
              key={`${e.href}-${i}`}
              href={e.href}
              className="codex-panel group block p-4 transition hover:border-amber-300/40 hover:bg-amber-200/[0.04]"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-base text-parchment group-hover:text-gold-bright">{e.title}</h3>
                <Icon name="chevron" className="mt-1 h-4 w-4 shrink-0 text-parchment-dim/60 group-hover:text-gold" />
              </div>
              {e.subtitle && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-parchment-dim">{e.subtitle}</p>}
              {e.tags && e.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {e.tags.slice(0, 3).map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export type TableRow = { cells: string[]; href?: string; searchText?: string };

export function FilterTable({
  columns,
  rows,
  placeholder = "Filter table…",
}: {
  columns: string[];
  rows: TableRow[];
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return !q ? rows : rows.filter((r) => (r.searchText ?? r.cells.join(" ")).toLowerCase().includes(q));
  }, [rows, query]);

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="relative max-w-md flex-1">
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-parchment-dim" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-md border border-amber-200/15 bg-white/[0.03] py-2.5 pl-9 pr-3 text-sm placeholder:text-parchment-dim/60 focus:border-amber-300/40 focus:outline-none"
          />
        </div>
        <span className="shrink-0 text-xs text-parchment-dim">{filtered.length} rows</span>
      </div>
      <div className="scrollbar-codex codex-panel overflow-x-auto">
        <table className="codex-table">
          <thead>
            <tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={i}>
                {r.cells.map((cell, j) => (
                  <td key={j}>
                    {j === 0 && r.href ? <Link href={r.href} className="text-gold-bright hover:underline">{cell}</Link> : cell || "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
