import { content } from "@/data/content";
import { ProsePage } from "@/components/Prose";

export const metadata = { title: "Grand Edition" };

export default function Page() {
  return <ProsePage page={content["grand-edition"]} crumbs={[{ label: "Grand Edition" }]} />;
}
