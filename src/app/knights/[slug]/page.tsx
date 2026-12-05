import Link from "next/link";
import { notFound } from "next/navigation";
import { elementColors, formatValue, knights, nations } from "@/lib/data";
import { PageHeader } from "@/components/PageHeader";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return knights.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const knight = knights.find((k) => k.slug === slug);
  return { title: knight ? knight.name : "Rune Knight" };
}

function StatBlock({ title, stats }: {
  title: string;
  stats: { hp: number | null; mp: number | null; str: number | null; int: number | null; agi: number | null; atk: number | null; def: number | null; runePower?: number | null };
}) {
  const items = [
    ["HP", stats.hp], ["MP", stats.mp], ["STR", stats.str], ["INT", stats.int],
    ["AGI", stats.agi], ["ATK", stats.atk], ["DEF", stats.def],
  ];
  if ("runePower" in stats) items.push(["Rune Power", stats.runePower ?? null]);
  return (
    <section className="codex-panel p-6">
      <h2 className="mb-4 font-display text-xl text-parchment">{title}</h2>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {items.map(([label, value]) => (
          <div key={label as string} className="stat-tile">
            <span className="label">{label}</span>
            <span className="value">{formatValue(value as number | null)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function KnightPage({ params }: { params: Params }) {
  const { slug } = await params;
  const knight = knights.find((k) => k.slug === slug);
  if (!knight) notFound();

  const nation = nations.find((n) => n.name === knight.nation);

  return (
    <>
      <PageHeader
        eyebrow={knight.isRuler ? "Ruler" : "Rune Knight"}
        title={knight.name}
        description={`${knight.startingClass} of ${knight.nation}${knight.promotedClass ? ` · promotes to ${knight.promotedClass}` : ""}`}
        crumbs={[
          { label: "Rune Knights", href: "/knights" },
          { label: knight.name },
        ]}
      />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {nation && <Link href={`/nations/${nation.slug}`} className="tag hover:border-amber-300/60">{nation.name}</Link>}
        {knight.isRuler && <span className="tag">Ruler</span>}
        {knight.elements.map((e) => (
          <span key={e} className="tag">
            <span className="element-dot" style={{ background: elementColors[e] ?? elementColors.Neutral }} />
            {e}
          </span>
        ))}
        {knight.runeGrowth && <span className="tag">Rune growth: {knight.runeGrowth}</span>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <StatBlock title={`Starting · Lv ${knight.startingLevel ?? "?"} ${knight.startingClass}`} stats={knight.stats} />
        <StatBlock
          title={`Promoted · Lv ${knight.promotedLevel ?? 30} ${knight.promotedClass ?? "—"}`}
          stats={knight.promotedStats}
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="codex-panel p-6">
          <h2 className="mb-4 font-display text-lg text-parchment">Rune profile</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Starting Rune Power</dt><dd className="text-right text-gold-bright">{formatValue(knight.runePower)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Level 30 Rune Power</dt><dd className="text-right text-gold-bright">{formatValue(knight.promotedStats.runePower)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Rune Area</dt><dd className="text-right text-parchment">{formatValue(knight.runeArea)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-parchment-dim">Rune Growth</dt><dd className="text-right text-parchment">{knight.runeGrowth || "—"}</dd></div>
          </dl>
          {knight.startingMonsters.length > 0 && (
            <>
              <h3 className="mb-2 mt-5 font-display text-base text-gold-bright">Starting monsters</h3>
              <div className="flex flex-wrap gap-1.5">
                {knight.startingMonsters.map((m) => {
                  const found = monstersFor(m);
                  return found ? <Link key={m} href={`/monsters/${found}`} className="tag hover:border-amber-300/60">{m}</Link> : <span key={m} className="tag">{m}</span>;
                })}
              </div>
            </>
          )}
        </section>

        <section className="codex-panel space-y-5 p-6">
          {knight.background && (
            <div>
              <h2 className="mb-2 font-display text-lg text-parchment">Background</h2>
              <p className="text-sm leading-relaxed text-parchment-dim">{knight.background}</p>
            </div>
          )}
          {knight.assessment && (
            <div>
              <h2 className="mb-2 font-display text-lg text-parchment">Usefulness</h2>
              <p className="text-sm leading-relaxed text-parchment-dim">{knight.assessment}</p>
              <p className="mt-2 text-[11px] text-parchment-dim/70">Adapted from the Character FAQ credited on the Sources page.</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

// Maps a monster name from a knight's starting loadout to a monster slug when possible.
import { monsters } from "@/lib/data";
function monstersFor(name: string) {
  const clean = name.replace(/\s*\d+$/, "").trim().toLowerCase();
  return monsters.find((m) => m.name.toLowerCase() === clean)?.slug;
}
