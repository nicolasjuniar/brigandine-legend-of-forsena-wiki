import { monsters } from "@/lib/data";
import { BrowseGrid } from "@/components/Browse";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Monsters" };

export default function MonstersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bestiary"
        title="Monsters"
        description="All 57 monster types from the Monster FAQ: rune cost, promotion requirements, spells, movement, attacks and special abilities."
        crumbs={[{ label: "Monsters" }]}
      />
      <BrowseGrid
        placeholder="Search monsters, families, spells…"
        entries={monsters.map((m) => ({
          title: m.name,
          subtitle: `${m.family} family · Rune Cost ${m.runeCost ?? "?"} · ${m.attacks.length} attack${m.attacks.length === 1 ? "" : "s"}`,
          href: `/monsters/${m.slug}`,
          tags: [m.family],
          searchText: `${m.name} ${m.family} ${m.spells.join(" ")} ${m.special.join(" ")} ${m.requirements}`,
        }))}
      />
    </>
  );
}
