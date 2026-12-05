import { content } from "@/data/content";
import { ProsePage } from "@/components/Prose";

export const metadata = { title: "Secrets & Unlocks" };

export default function Page() {
  return <ProsePage page={content["secrets"]} crumbs={[{ label: "Secrets & Unlocks" }]} />;
}
