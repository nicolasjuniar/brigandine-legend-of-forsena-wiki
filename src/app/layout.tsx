import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { Sidebar } from "@/components/Sidebar";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Forsena Codex — Brigandine Wiki",
    template: "%s | Forsena Codex",
  },
  description:
    "An open-source fan wiki for Brigandine: The Legend of Forsena — nations, Rune Knights, monsters, classes, magic, items, quests and strategy.",
  keywords: ["Brigandine", "Legend of Forsena", "wiki", "Rune Knights", "PlayStation", "strategy guide"],
  openGraph: {
    title: "Forsena Codex — Brigandine Wiki",
    description: "Nations, Rune Knights, monsters, classes, magic, items, quests and strategy for Brigandine: The Legend of Forsena.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <div className="mx-auto flex max-w-[1400px]">
          <Sidebar />
          <main className="min-w-0 flex-1 px-5 py-10 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
