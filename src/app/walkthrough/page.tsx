import { content } from "@/data/content";
import { ProsePage } from "@/components/Prose";

export const metadata = { title: "Strategy Guide" };

export default function Page() {
  return <ProsePage page={content["walkthrough"]} crumbs={[{ label: "Strategy Guide" }]} />;
}
