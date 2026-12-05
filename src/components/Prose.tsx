import type { ContentPage } from "@/lib/types";
import { PageHeader } from "@/components/PageHeader";

export function ProsePage({ page, crumbs }: { page: ContentPage; crumbs?: { label: string; href?: string }[] }) {
  return (
    <>
      <PageHeader title={page.title} description={page.description} crumbs={crumbs} />
      <article className="prose-codex max-w-3xl text-[15px]">
        {page.sections.map((section, i) => (
          <section key={i}>
            <h2 id={`section-${i}`}>{section.heading}</h2>
            {section.paragraphs?.map((p, j) => <p key={j}>{p}</p>)}
            {section.list && (
              <ul>
                {section.list.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            )}
            {section.note && (
              <p className="mt-4 rounded-lg border border-amber-200/15 bg-amber-200/[0.04] px-4 py-3 text-[13px] text-parchment-dim">
                <strong className="mr-2">Note.</strong>{section.note}
              </p>
            )}
          </section>
        ))}
      </article>
    </>
  );
}
