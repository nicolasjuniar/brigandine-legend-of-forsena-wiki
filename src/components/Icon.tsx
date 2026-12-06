type IconName =
  | "home" | "book" | "swords" | "shield" | "map" | "crown" | "spark"
  | "skull" | "flask" | "gem" | "scroll" | "key" | "star" | "link"
  | "search" | "menu" | "close" | "chevron" | "sun" | "moon";

const paths: Record<IconName, React.ReactNode> = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M9.5 21v-6h5v6" /></>,
  book: <><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22z" /><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /></>,
  swords: <><path d="M14.5 3.5 20 3l-.5 5.5L9 19l-4 1 1-4L16.5 4" /><path d="M6 14l-3 3" /><path d="M14 20l3-3" /></>,
  shield: <><path d="M12 2 4.5 5v6.5c0 5 3.2 8.7 7.5 10.5 4.3-1.8 7.5-5.5 7.5-10.5V5z" /><path d="M12 7v9" /><path d="M8.5 11.5h7" /></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15M15 6v15" /></>,
  crown: <><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" /><path d="M5 21h14" /></>,
  spark: <><path d="M12 2v6M12 16v6M2 12h6M16 12h6" /><path d="m5 5 4 4M15 15l4 4M19 5l-4 4M9 15l-4 4" /></>,
  skull: <><path d="M5 10a7 7 0 0 1 14 0v4l-2 2v3H7v-3l-2-2z" /><path d="M9 11h.01M15 11h.01" /><path d="M10 19v-3M14 19v-3" /></>,
  flask: <><path d="M9 2h6M10 2v6l-5 9a3 3 0 0 0 2.7 4.5h8.6A3 3 0 0 0 19 17l-5-9V2" /><path d="M7.5 15h9" /></>,
  gem: <><path d="m6 3 12 0 3 6-9 12L3 9z" /><path d="M3 9h18M9 3 6 9l6 12M15 3l3 6-6 12" /></>,
  scroll: <><path d="M6 3h11a2 2 0 0 1 2 2v13a3 3 0 0 1-3 3H6a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z" /><path d="M9 8h7M9 12h7M9 16h4" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M17 6l2 2M14 9l2 2" /></>,
  star: <><path d="m12 2 3 6.5 7 .9-5 4.8 1.3 7L12 18l-6.3 3.2L7 14.2 2 9.4l7-.9z" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.5.5l2-2A5 5 0 0 0 12.5 4l-1.5 1.5" /><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2A5 5 0 0 0 11.5 20l1.5-1.5" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  close: <><path d="M5 5l14 14M19 5 5 19" /></>,
  chevron: <><path d="m9 6 6 6-6 6" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></>,
};

export function Icon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const key = (name in paths ? name : "spark") as IconName;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[key]}
    </svg>
  );
}
