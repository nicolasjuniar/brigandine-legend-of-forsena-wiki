import { knights } from "@/lib/data";
import { BrowseGrid } from "@/components/Browse";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Rune Knights" };

export default function KnightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The World"
        title="Rune Knights"
        description="Every knight documented in the character FAQ, with starting and level-30 stats, Rune Power, elements and starting monsters."
        crumbs={[{ label: "Rune Knights" }]}
      />
      <BrowseGrid
        placeholder="Search knights by name, nation, class…"
        entries={knights.map((k) => ({
          title: k.name,
          subtitle: `${k.startingClass} (Lv ${k.startingLevel ?? "?"}) · Rune Power ${k.runePower ?? "?"} · ${k.nation}`,
          href: `/knights/${k.slug}`,
          tags: [k.nation, k.isRuler ? "Ruler" : k.promotedClass || "Knight"],
          searchText: `${k.name} ${k.nation} ${k.startingClass} ${k.promotedClass} ${k.elements.join(" ")}`,
        }))}
      />
    </>
  );
}
