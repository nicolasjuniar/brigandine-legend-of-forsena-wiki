import Link from "next/link";
import { notFound } from "next/navigation";
import { formatValue, monsters } from "@/lib/data";
import { PageHeader } from "@/components/PageHeader";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return monsters.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const monster = monsters.find((m) => m.slug === slug);
  return { title: monster ? monster.name : "Monster" };
}

export default async function MonsterPage({ params }: { params: Params }) {
  const { slug } = await params;
  const monster = monsters.find((m) => m.slug === slug);
  if (!monster) notFound();

  const family = monsters.filter((m) => m.family === monster.family && m.slug !== monster.slug);

  return (
    <>
      <PageHeader
        eyebrow="Bestiary"
        title={monster.name}
        description={`${monster.family} family${monster.runeCost !== null ? ` · Rune Cost ${monster.runeCost}` : ""}`}
        crumbs={[{ label: "Monsters", href: "/monsters" }, { label: monster.name }]}
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <Link href="/monsters" className="tag hover:border-amber-300/60">{monster.family}</Link>
        {monster.special.map((s) => <span key={s} className="tag">{s}</span>)}
        {monster.runeCost === null && <span className="tag">Data unavailable</span>}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="codex-panel overflow-hidden">
            <h2 className="border-b border-amber-200/15 px-6 py-4 font-display text-xl text-parchment">Attacks</h2>
            {monster.attacks.length === 0 ? (
              <p className="p-6 text-sm text-parchment-dim">No attack data recorded in the source FAQ.</p>
            ) : (
              <div className="scrollbar-codex overflow-x-auto">
                <table className="codex-table">
                  <thead><tr><th>Attack</th><th>Range</th><th>Ground</th><th>Sky</th><th>MP</th><th>Notes</th></tr></thead>
                  <tbody>
                    {monster.attacks.map((a, i) => (
                      <tr key={i}>
                        <td className="whitespace-nowrap text-parchment">{a.name}</td>
                        <td className="text-parchment-dim">{a.range || "—"}</td>
                        <td className="text-gold-bright">{a.ground ?? "—"}</td>
                        <td className="text-gold-bright">{a.sky ?? "—"}</td>
                        <td className="text-parchment-dim">{formatValue(a.mp)}</td>
                        <td className="min-w-44 text-parchment-dim">{a.note || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {monster.spells.length > 0 && (
            <section className="codex-panel p-6">
              <h2 className="mb-3 font-display text-lg text-parchment">Spells</h2>
              <div className="flex flex-wrap gap-1.5">
                {monster.spells.map((s) => <Link key={s} href="/magic" className="tag hover:border-amber-300/60">{s}</Link>)}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <section className="codex-panel p-6">
            <h2 className="mb-4 font-display text-lg text-parchment">Profile</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Rune Cost</dt><dd className="text-right text-gold-bright">{formatValue(monster.runeCost)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Requirements</dt><dd className="text-right text-parchment">{monster.requirements || "—"}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Movement</dt><dd className="text-right text-parchment">{monster.move ?? "—"}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Special</dt><dd className="text-right text-parchment">{monster.special.join(", ") || "None"}</dd></div>
            </dl>
            {monster.notes && <p className="mt-5 text-xs italic leading-relaxed text-parchment-dim">{monster.notes}</p>}
          </section>

          {family.length > 0 && (
            <section className="codex-panel p-6">
              <h2 className="mb-3 font-display text-lg text-parchment">Other {monster.family} monsters</h2>
              <div className="space-y-1">
                {family.map((m) => (
                  <Link key={m.slug} href={`/monsters/${m.slug}`} className="flex items-center justify-between rounded px-2 py-1.5 text-sm text-parchment-dim hover:bg-white/5 hover:text-parchment">
                    <span>{m.name}</span><span className="text-xs text-gold/70">Rune {m.runeCost ?? "?"}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
