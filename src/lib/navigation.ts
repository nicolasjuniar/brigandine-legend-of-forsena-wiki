export type NavItem = { href: string; label: string; icon: string };
export type NavGroup = { title: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
  {
    title: "The Codex",
    items: [
      { href: "/", label: "Home", icon: "home" },
      { href: "/story", label: "Story", icon: "book" },
      { href: "/gameplay", label: "Gameplay", icon: "swords" },
      { href: "/walkthrough", label: "Strategy Guide", icon: "shield" },
    ],
  },
  {
    title: "The World",
    items: [
      { href: "/nations", label: "Nations", icon: "map" },
      { href: "/knights", label: "Rune Knights", icon: "crown" },
      { href: "/classes", label: "Classes", icon: "spark" },
      { href: "/monsters", label: "Monsters", icon: "skull" },
    ],
  },
  {
    title: "Reference",
    items: [
      { href: "/magic", label: "Magic", icon: "flask" },
      { href: "/items", label: "Items", icon: "gem" },
      { href: "/quests", label: "Quests", icon: "scroll" },
      { href: "/recruitment", label: "Recruitment", icon: "key" },
      { href: "/secrets", label: "Secrets & Unlocks", icon: "star" },
      { href: "/grand-edition", label: "Grand Edition", icon: "book" },
      { href: "/sources", label: "Sources & Credits", icon: "link" },
    ],
  },
];

export const allNavItems = navGroups.flatMap((g) => g.items);
