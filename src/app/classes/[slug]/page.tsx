import Link from "next/link";
import { notFound } from "next/navigation";
import { classes, elementColors } from "@/lib/data";
import { PageHeader } from "@/components/PageHeader";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return classes.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const cls = classes.find((c) => c.slug === slug);
  return { title: cls ? `${cls.name} Class` : "Class" };
}

export default async function ClassPage({ params }: { params: Params }) {
  const { slug } = await params;
  const cls = classes.find((c) => c.slug === slug);
  if (!cls) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Class"
        title={cls.name}
        description={`${cls.gender} class · Tier ${cls.tier}`}
        crumbs={[{ label: "Classes", href: "/classes" }, { label: cls.name }]}
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <span className="tag">{cls.gender}</span>
        <span className="tag">Tier {cls.tier}</span>
        {cls.elements.map((e) => (
          <span key={e} className="tag">
            <span className="element-dot" style={{ background: elementColors[e] ?? elementColors.Neutral }} />{e}
          </span>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="stat-tile"><span className="label">Base ATK</span><span className="value">{cls.baseAtk ?? "—"}</span></div>
        <div className="stat-tile"><span className="label">Base DEF</span><span className="value">{cls.baseDef ?? "—"}</span></div>
        {Object.entries(cls.growth).map(([k, v]) => (
          <div key={k} className="stat-tile"><span className="label">{k} growth</span><span className="value text-lg">{v ?? "—"}</span></div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="codex-panel p-6">
          <h2 className="mb-3 font-display text-lg text-parchment">Capabilities</h2>
          <h3 className="mb-2 text-xs uppercase tracking-widest text-gold/80">Spells</h3>
          <div className="mb-5 flex flex-wrap gap-1.5">
            {cls.spells.length ? cls.spells.map((s) => <Link key={s} href="/magic" className="tag hover:border-amber-300/60">{s}</Link>) : <span className="text-sm text-parchment-dim">None</span>}
          </div>
          <h3 className="mb-2 text-xs uppercase tracking-widest text-gold/80">Attacks</h3>
          <div className="mb-5 flex flex-wrap gap-1.5">
            {cls.attacks.length ? cls.attacks.map((a) => <span key={a} className="tag">{a}</span>) : <span className="text-sm text-parchment-dim">—</span>}
          </div>
          <h3 className="mb-2 text-xs uppercase tracking-widest text-gold/80">Class changes</h3>
          <div className="flex flex-wrap gap-1.5">
            {cls.classChanges.length ? cls.classChanges.map((c) => {
              const found = classes.find((x) => x.name === c);
              return found ? <Link key={c} href={`/classes/${found.slug}`} className="tag hover:border-amber-300/60">{c}</Link> : <span key={c} className="tag">{c}</span>;
            }) : <span className="text-sm text-parchment-dim">Final class</span>}
          </div>
        </section>

        <section className="codex-panel p-6">
          <h2 className="mb-3 font-display text-lg text-parchment">Notes</h2>
          <p className="text-sm leading-relaxed text-parchment-dim">{cls.comments || "No additional notes recorded in the source FAQs."}</p>
          <p className="mt-4 text-[11px] text-parchment-dim/70">Adapted from the Character FAQ credited on the Sources page.</p>
        </section>
      </div>
    </>
  );
}
