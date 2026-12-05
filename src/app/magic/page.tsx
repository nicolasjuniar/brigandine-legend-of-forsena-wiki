import { elementColors, spells } from "@/lib/data";
import { FilterTable } from "@/components/Browse";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Magic" };

export default function MagicPage() {
  const elements = ["White", "Black", "Red", "Blue", "Green"];
  return (
    <>
      <PageHeader
        eyebrow="Reference"
        title="Magic & Spells"
        description="Every spell in the game with its element, MP cost, base power, range and effect. Magic damage is caster INT + base power − target INT."
        crumbs={[{ label: "Magic" }]}
      />
      <p className="mb-6 flex flex-wrap gap-2">
        {elements.map((e) => (
          <span key={e} className="tag">
            <span className="element-dot" style={{ background: elementColors[e] }} />{e}
          </span>
        ))}
      </p>
      <FilterTable
        placeholder="Search spells and effects…"
        columns={["Spell", "Element", "MP", "Power", "Range", "Effect"]}
        rows={spells.map((s) => ({
          cells: [s.name, s.element, s.mp === null ? "—" : String(s.mp), s.power === null ? "—" : String(s.power), s.range || "—", s.description],
        }))}
      />
    </>
  );
}
