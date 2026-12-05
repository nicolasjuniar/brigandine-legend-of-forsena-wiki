import Link from "next/link";
import { notFound } from "next/navigation";
import { formatValue, knights, nations } from "@/lib/data";
import { PageHeader } from "@/components/PageHeader";
import { Icon } from "@/components/Icon";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return nations.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const nation = nations.find((n) => n.slug === slug);
  return { title: nation ? nation.name : "Nation" };
}

export default async function NationPage({ params }: { params: Params }) {
  const { slug } = await params;
  const nation = nations.find((n) => n.slug === slug);
  if (!nation) notFound();

  const roster = knights.filter((k) => k.nation === nation.name);
  const ruler = knights.find((k) => k.name === nation.ruler);

  return (
    <>
      <PageHeader
        eyebrow="Nation"
        title={nation.name}
        description={`Ruled by ${nation.ruler}. ${nation.difficulty ? `Difficulty: ${nation.difficulty}.` : ""}`}
        crumbs={[{ label: "Nations", href: "/nations" }, { label: nation.name }]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="codex-panel p-6">
            <h2 className="mb-3 font-display text-xl text-parchment">Background</h2>
            <p className="text-sm leading-relaxed text-parchment-dim">{nation.background || "No summary recorded in the source FAQs."}</p>
            {nation.location && (
              <>
                <h3 className="mb-2 mt-6 font-display text-base text-gold-bright">Location</h3>
                <p className="text-sm leading-relaxed text-parchment-dim">{nation.location}</p>
              </>
            )}
            {nation.strategy && (
              <>
                <h3 className="mb-2 mt-6 font-display text-base text-gold-bright">Strategic overview</h3>
                <p className="text-sm leading-relaxed text-parchment-dim">{nation.strategy}</p>
              </>
            )}
          </section>

          <section className="codex-panel overflow-hidden">
            <div className="border-b border-amber-200/15 px-6 py-4">
              <h2 className="font-display text-xl text-parchment">Castles</h2>
              <p className="mt-1 text-xs text-parchment-dim">Income is the mana generated each month. Summons are the monsters available there.</p>
            </div>
            {nation.castles.length === 0 ? (
              <p className="p-6 text-sm text-parchment-dim">No castle data recorded in the source FAQs.</p>
            ) : (
              <div className="scrollbar-codex overflow-x-auto">
                <table className="codex-table">
                  <thead><tr><th>Castle</th><th>Income</th><th>Summons</th><th>Notes</th></tr></thead>
                  <tbody>
                    {nation.castles.map((c) => (
                      <tr key={c.name}>
                        <td className="whitespace-nowrap text-parchment">{c.name}</td>
                        <td className="text-gold-bright">{c.income}</td>
                        <td className="min-w-48 text-parchment-dim">{c.summons.join(", ") || "—"}</td>
                        <td className="min-w-56 text-parchment-dim">{c.note || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <div className="space-y-6">
          <section className="codex-panel p-6">
            <h2 className="mb-4 font-display text-xl text-parchment">At a glance</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Ruler</dt><dd className="text-right text-parchment">{nation.ruler}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Color</dt><dd className="text-right text-parchment">{nation.color || "—"}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Difficulty</dt><dd className="text-right text-parchment">{nation.difficulty || "—"}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Starting mana</dt><dd className="text-right text-gold-bright">{formatValue(nation.startingMana)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Starting castles</dt><dd className="text-right text-parchment">{nation.startingCastles.length}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Starting knights</dt><dd className="text-right text-parchment">{nation.startingKnights.length}</dd></div>
            </dl>
            {ruler && (
              <Link href={`/knights/${ruler.slug}`} className="mt-5 flex items-center justify-between rounded-md border border-amber-300/20 bg-amber-300/[0.05] px-3 py-2.5 text-sm text-gold-bright hover:border-amber-300/40">
                View {ruler.name}&apos;s stats <Icon name="chevron" className="h-4 w-4" />
              </Link>
            )}
          </section>

          <section className="codex-panel p-6">
            <h2 className="mb-3 font-display text-lg text-parchment">Starting knights</h2>
            <div className="flex flex-wrap gap-1.5">
              {nation.startingKnights.map((k) => {
                const found = knights.find((x) => x.name === k);
                return found ? (
                  <Link key={k} href={`/knights/${found.slug}`} className="tag hover:border-amber-300/60 hover:text-gold-bright">{k}</Link>
                ) : <span key={k} className="tag">{k}</span>;
              })}
            </div>
            {nation.storyKnights.length > 0 && (
              <>
                <h3 className="mb-2 mt-5 font-display text-base text-gold-bright">Join through story / events</h3>
                <div className="flex flex-wrap gap-1.5">
                  {nation.storyKnights.map((k) => <span key={k} className="tag">{k}</span>)}
                </div>
              </>
            )}
          </section>

          {nation.promotedMonsters.length > 0 && (
            <section className="codex-panel p-6">
              <h2 className="mb-3 font-display text-lg text-parchment">Promoted monsters</h2>
              <div className="flex flex-wrap gap-1.5">{nation.promotedMonsters.map((m) => <span key={m} className="tag">{m}</span>)}</div>
            </section>
          )}

          {roster.length > 0 && (
            <section className="codex-panel p-6">
              <h2 className="mb-3 font-display text-lg text-parchment">Documented knights ({roster.length})</h2>
              <div className="space-y-1">
                {roster.map((k) => (
                  <Link key={k.slug} href={`/knights/${k.slug}`} className="flex items-center justify-between rounded px-2 py-1.5 text-sm text-parchment-dim hover:bg-white/5 hover:text-parchment">
                    <span>{k.name}</span><span className="text-xs text-gold/70">{k.startingClass}</span>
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
