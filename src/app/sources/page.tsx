import { sources } from "@/lib/data";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Sources & Credits" };

export default function SourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Attribution"
        title="Sources & Credits"
        description="This wiki reorganizes information written by community contributors. Every document used is listed below with its author and archive link."
        crumbs={[{ label: "Sources & Credits" }]}
      />

      <div className="prose-codex mb-8 max-w-3xl text-sm">
        <p>
          The original documents were published on GameFAQs and are archived by the Internet Archive. This
          site does not host copies of those guides. Data has been parsed, condensed and paraphrased into
          wiki pages, and the original authors retain all rights to their writing. If you are an author and
          would like changes, open an issue in the project repository.
        </p>
        <p>
          The North American instruction manual is a primary source shipped with the game. The Brigandine
          Wiki is a community resource: its entries were cross-checked against the GameFAQs data before use
          (Lance&apos;s starting stats and the Angel&apos;s Rune Cost and movement matched exactly). Where
          the manual and an older FAQ give different elemental multipliers, both figures are shown with
          their source instead of being merged into one untraceable number.
        </p>
        <p>
          Brigandine and Forsena are trademarks of their respective owners. This is a non-commercial,
          fan-made reference project.
        </p>
      </div>

      <div className="space-y-4">
        {sources.map((s) => (
          <article key={s.id} className="codex-panel p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg text-parchment">{s.title}</h2>
                <p className="mt-1 text-xs text-gold/80">
                  {s.author}{s.version ? ` · v${s.version}` : ""}{s.date ? ` · ${s.date}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href={s.url} target="_blank" rel="noreferrer" className="rounded-md border border-amber-300/25 px-3 py-1.5 text-xs text-gold-bright hover:bg-amber-300/10">
                  Original
                </a>
                {s.archiveUrl && (
                  <a href={s.archiveUrl} target="_blank" rel="noreferrer" className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-parchment-dim hover:border-amber-300/30 hover:text-parchment">
                    Archived copy
                  </a>
                )}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.usedFor.map((u) => <span key={u} className="tag">{u}</span>)}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
