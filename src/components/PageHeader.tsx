import Link from "next/link";
import { Icon } from "@/components/Icon";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-parchment-dim">
      <Link href="/" className="hover:text-gold-bright">Home</Link>
      {items.map((c, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <Icon name="chevron" className="h-3 w-3 opacity-50" />
          {c.href ? (
            <Link href={c.href} className="hover:text-gold-bright">{c.label}</Link>
          ) : (
            <span className="text-parchment">{c.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
}) {
  return (
    <header className="mb-9">
      {crumbs && <Breadcrumbs items={crumbs} />}
      {eyebrow && (
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">{eyebrow}</p>
      )}
      <h1 className="font-display text-3xl font-semibold text-parchment sm:text-4xl">{title}</h1>
      {description && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-parchment-dim sm:text-base">{description}</p>}
      <div className="mt-5 h-px w-full bg-gradient-to-r from-amber-300/40 via-amber-300/10 to-transparent" />
    </header>
  );
}
