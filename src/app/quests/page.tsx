import { quests } from "@/lib/data";
import { FilterTable } from "@/components/Browse";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Quests" };

export default function QuestsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reference"
        title="Quests & Events"
        description="Random quest outcomes from the Quests FAQ and the recruitment conditions documented in the Recruitment Guide."
        crumbs={[{ label: "Quests" }]}
      />
      <div className="mb-6 rounded-lg border border-amber-200/15 bg-amber-200/[0.04] p-4 text-sm leading-relaxed text-parchment-dim">
        Quests take a knight out of action for an unpredictable number of months. Outcomes range from stat
        boosts and items to new knights — and sometimes injury. See{" "}
        <a href="/gameplay" className="text-rune underline underline-offset-2">Gameplay</a> for the underlying rules.
      </div>
      <FilterTable
        placeholder="Search quests, rewards, requirements…"
        columns={["Quest / Event", "Requirements", "Reward / Outcome"]}
        rows={quests.map((q) => ({
          cells: [q.name, q.conditions, q.reward],
        }))}
      />
    </>
  );
}
