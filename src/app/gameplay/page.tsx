import { content } from "@/data/content";
import { ProsePage } from "@/components/Prose";

export const metadata = { title: "Gameplay & Mechanics" };

export default function Page() {
  return <ProsePage page={content["gameplay"]} crumbs={[{ label: "Gameplay & Mechanics" }]} />;
}
