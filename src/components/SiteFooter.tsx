import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-amber-200/10 bg-ink-900/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-xs text-parchment-dim sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm text-parchment">Forsena Codex</p>
          <p className="mt-1 max-w-xl leading-relaxed">
            An independent, open-source wiki for <em>Brigandine: The Legend of Forsena</em>. Game data is
            adapted from community-written FAQs; see the <Link href="/sources" className="text-rune underline underline-offset-2 hover:text-gold-bright">Sources &amp; Credits</Link> page.
          </p>
        </div>
        <p className="shrink-0 leading-relaxed">
          Brigandine is © Hearty Robin / Atlus. This project is fan-made and not affiliated with the copyright holders.
          <br />
          Site code licensed under MIT · FAQ-derived content credited to its authors.
        </p>
      </div>
    </footer>
  );
}
