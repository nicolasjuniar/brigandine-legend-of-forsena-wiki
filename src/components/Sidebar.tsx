"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navGroups } from "@/lib/navigation";
import { Icon } from "@/components/Icon";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="scrollbar-codex sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 overflow-y-auto border-r border-amber-200/10 bg-ink-900/40 py-6 pl-4 pr-3 lg:block">
      <nav>
        {navGroups.map((group) => (
          <div key={group.title} className="mb-7">
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/70">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 rounded-md px-3 py-2 text-[13px] transition ${
                        active
                          ? "bg-amber-300/12 text-gold-bright ring-1 ring-inset ring-amber-300/20"
                          : "text-parchment-dim hover:bg-white/[0.04] hover:text-parchment"
                      }`}
                    >
                      <Icon name={item.icon} className={`h-4 w-4 shrink-0 ${active ? "text-gold" : "opacity-70"}`} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="mx-3 mt-2 rounded-lg border border-amber-200/10 bg-amber-200/[0.03] p-3">
        <p className="text-[11px] leading-relaxed text-parchment-dim">
          A fan-made, open-source wiki built from community FAQs. Not affiliated with Atlus or Hearty Robin.
        </p>
      </div>
    </aside>
  );
}
