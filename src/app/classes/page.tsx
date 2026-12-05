import { classes } from "@/lib/data";
import { BrowseGrid } from "@/components/Browse";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Classes" };

export default function ClassesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reference"
        title="Rune Knight Classes"
        description="Male, female and unique classes with base attack and defense, stat growth, spells and promotion paths."
        crumbs={[{ label: "Classes" }]}
      />
      <BrowseGrid
        placeholder="Search classes, spells, elements…"
        entries={classes.map((c) => ({
          title: c.name,
          subtitle: `Tier ${c.tier} · ${c.gender}${c.elements.length ? ` · ${c.elements.join(" / ")}` : ""}`,
          href: `/classes/${c.slug}`,
          tags: [c.gender, `Tier ${c.tier}`, ...c.elements],
          searchText: `${c.name} ${c.spells.join(" ")} ${c.elements.join(" ")} ${c.classChanges.join(" ")}`,
        }))}
      />
    </>
  );
}
