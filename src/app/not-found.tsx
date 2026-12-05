import Link from "next/link";

export default function NotFound() {
  return (
    <div className="codex-panel mx-auto max-w-xl px-6 py-16 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-gold">Lost on the map</p>
      <h1 className="mt-3 font-display text-3xl text-parchment">Page not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-parchment-dim">
        That entry is not in the codex. Try the search (⌘K) or return to the home page.
      </p>
      <Link href="/" className="mt-6 inline-block rounded-md border border-amber-300/40 bg-amber-300/10 px-5 py-2.5 text-sm text-gold-bright hover:bg-amber-300/20">
        Back to the codex
      </Link>
    </div>
  );
}
