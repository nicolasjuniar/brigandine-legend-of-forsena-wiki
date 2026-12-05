import { content } from "@/data/content";
import { ProsePage } from "@/components/Prose";

export const metadata = { title: "Recruitment" };

export default function Page() {
  return <ProsePage page={content["recruitment"]} crumbs={[{ label: "Recruitment" }]} />;
}
