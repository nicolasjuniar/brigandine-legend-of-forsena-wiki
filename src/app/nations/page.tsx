import { nations } from "@/lib/data";
import { BrowseGrid } from "@/components/Browse";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Nations" };

export default function NationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The World"
        title="Nations of Forsena"
        description="Six kingdoms fight for control of the continent. Pick a nation to see its ruler, borders, starting resources, knights and castles."
        crumbs={[{ label: "Nations" }]}
      />
      <BrowseGrid
        placeholder="Search nations, rulers, castles…"
        entries={nations.map((n) => ({
          title: n.name,
          subtitle: `Ruler: ${n.ruler}${n.difficulty ? ` · Difficulty: ${n.difficulty}` : ""} · ${n.castles.length} castles`,
          href: `/nations/${n.slug}`,
          tags: [n.color || "Neutral", n.difficulty || "Unknown"].filter(Boolean),
          searchText: `${n.name} ${n.ruler} ${n.background} ${n.castles.map((c) => c.name).join(" ")}`,
        }))}
      />
    </>
  );
}
