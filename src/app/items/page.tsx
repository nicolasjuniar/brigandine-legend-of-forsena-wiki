import { items } from "@/lib/data";
import { FilterTable } from "@/components/Browse";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Items" };

const categories = ["Weapon", "Accessory", "Shield", "Plate Mail", "Robe", "Helmet", "Hat", "Glove", "Boot"];

export default function ItemsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reference"
        title="Items & Equipment"
        description="Weapons, accessories and armor compiled from the FAQ equipment tables. Filter the list by name or effect."
        crumbs={[{ label: "Items" }]}
      />
      <p className="mb-6 flex flex-wrap gap-1.5">
        {categories.map((c) => <span key={c} className="tag">{c}</span>)}
      </p>
      <FilterTable
        placeholder="Search items, effects, elemental resistance…"
        columns={["Item", "Category", "Effect", "Notes"]}
        rows={items.map((i) => ({
          cells: [i.name, i.category, i.effect, [i.notes, i.classes?.length ? `Classes: ${i.classes.join(", ")}` : ""].filter(Boolean).join(" · ")],
        }))}
      />
    </>
  );
}
