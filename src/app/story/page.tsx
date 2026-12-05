import { content } from "@/data/content";
import { ProsePage } from "@/components/Prose";

export const metadata = { title: "Story" };

export default function Page() {
  return <ProsePage page={content["story"]} crumbs={[{ label: "Story" }]} />;
}
