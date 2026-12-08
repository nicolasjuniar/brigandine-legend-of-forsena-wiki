import Link from "next/link";
import { classes, items, knights, monsters, nations, quests, sources, spells } from "@/lib/data";
import { Icon } from "@/components/Icon";

const features = [
  { href: "/nations", icon: "map", title: "Nations & Castles", text: "All six nations, their rulers, borders, starting resources and castle-by-castle notes." },
  { href: "/knights", icon: "crown", title: "Rune Knights", text: "Nearly a hundred knights with starting and level-30 stats, elements and assessments." },
  { href: "/monsters", icon: "skull", title: "Bestiary", text: "57 monster types with rune costs, promotions, spells, attacks and special abilities." },
  { href: "/gameplay", icon: "swords", title: "Gameplay", text: "Damage formulas, elements, mana, rune power, battle rules and terrain effects." },
  { href: "/magic", icon: "flask", title: "Magic", text: "Every spell by element with MP cost, power and range." },
  { href: "/items", icon: "gem", title: "Items", text: "Weapons, accessories, armor and boots compiled into one searchable list." },
];

const stats = [
  { label: "Rune Knights", value: knights.length },
  { label: "Monsters", value: monsters.length },
  { label: "Classes", value: classes.length },
  { label: "Spells", value: spells.length },
  { label: "Items", value: items.length },
  { label: "Quests", value: quests.length },
  { label: "Nations", value: nations.length },
  { label: "Sources", value: sources.length },
];

export default function HomePage() {
  return (
    <>
      <section className="codex-panel relative overflow-hidden px-7 py-12 sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-300/5 blur-3xl" />
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">The PlayStation classic, documented</p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-parchment sm:text-5xl">
          Forsena Codex
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-parchment-dim sm:text-lg">
          A community-built wiki for <em className="text-parchment">Brigandine: The Legend of Forsena</em>.
          Browse the nations, knights, monsters and mechanics of Hearty Robin&apos;s 1998 tactical
          strategy RPG — all organized into individual pages, with no redirects to other wikis.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/gameplay" className="rounded-md border border-amber-300/40 bg-amber-300/15 px-5 py-2.5 text-sm font-medium text-gold-bright transition hover:bg-amber-300/25">
            Start with the mechanics
          </Link>
          <Link href="/knights" className="rounded-md border border-white/12 px-5 py-2.5 text-sm text-parchment transition hover:border-amber-300/40 hover:text-gold-bright">
            Browse Rune Knights
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold/80">Inside the codex</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {stats.map((s) => (
            <div key={s.label} className="stat-tile text-center">
              <span className="value">{s.value}</span>
              <span className="label mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-5 font-display text-2xl text-parchment">Explore the wiki</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Link key={f.href} href={f.href} className="codex-panel group p-5 transition hover:border-amber-300/40">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md border border-amber-300/25 bg-amber-300/10 text-gold">
                <Icon name={f.icon} className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg text-parchment group-hover:text-gold-bright">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-dim">{f.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="codex-panel p-6">
          <h2 className="font-display text-xl text-parchment">About this project</h2>
          <p className="mt-3 text-sm leading-relaxed text-parchment-dim">
            Forsena Codex is an independent, open-source wiki. Its data is adapted and reorganized from
            the archived GameFAQs guides and the Wikipedia article listed on the{" "}
            <Link href="/sources" className="text-rune underline underline-offset-2 hover:text-gold-bright">Sources &amp; Credits</Link>{" "}
            page. The original guide authors retain credit for their work; this site does not reproduce
            their documents verbatim or replace them.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-parchment-dim">
            It is built with Next.js and Tailwind CSS and contains no tracking, advertising or personal data collection.
          </p>
        </div>
        <div className="codex-panel p-6">
          <h2 className="font-display text-xl text-parchment">The war in one paragraph</h2>
          <p className="mt-3 text-sm leading-relaxed text-parchment-dim">
            Admiral Zemeckis, corrupted by the Death Knight Cador, assassinates the King of Almekia and
            proclaims himself emperor. Prince Lance flees to Padstow and takes its throne, then fights to
            reunite the continent — while Norgard, Leonia, Caerleon, Iscalio and the new Esgares Empire
            each pursue their own designs on Forsena.
          </p>
          <Link href="/story" className="mt-4 inline-flex items-center gap-2 text-sm text-gold-bright hover:underline">
            Read the full story <Icon name="chevron" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
