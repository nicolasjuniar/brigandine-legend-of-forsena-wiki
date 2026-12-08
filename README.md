# Forsena Codex — Brigandine Wiki

An **open-source fan wiki** for *Brigandine: The Legend of Forsena* (Hearty Robin / Atlus, PlayStation, 1998).

This is a real, multi-page wiki — not a redirect or a frame around GameFAQs. Information from community guides is parsed, condensed and reorganized into individual pages for nations, Rune Knights, classes, monsters, spells, items, quests, mechanics and story.

## Features

- **Dedicated pages** for every nation (with castle income, summons and notes), 99 Rune Knights (starting and level-30 stats), 57 monsters, 46 classes, 30 spells, 117 items and 61 quests/events.
- **Fast local search** across every entry — press <kbd>⌘K</kbd> / <kbd>Ctrl+K</kbd>. Nothing is sent to a server.
- **Light and dark themes** with a one-click toggle in the header, saved to `localStorage` and defaulting to your system preference.
- **Responsive layout** with a desktop sidebar, mobile navigation and breadcrumbs.
- **Static-first Next.js** build: all content ships as static data, so the site works without a backend.
- **Source-checked mechanics.** Element, status and battle rules are cross-checked against the original North American instruction manual, and conflicting FAQ numbers are labeled rather than guessed.
- **Fully offline data.** Every entry ships as local JSON/TypeScript in the build. No API calls, CDN, fonts, images or analytics at runtime — only the optional attribution links on the Sources page point to the web.
- **No assets, no tracking, no ads.** The game's artwork was not reused; the interface uses CSS and inline SVG icons only. Assets are optional and none are bundled, which keeps the repository clean and safe to publish.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router, React 19, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/) v4
- Static JSON data under `src/data/`, typed in `src/lib/types.ts`

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Production build:

```bash
npm run build
npm start
```

### Themes

The header has a theme toggle (sun / moon icon). It switches between a dark "ink" palette and a light "parchment" palette.

- The choice is saved in `localStorage` under `forsena-theme`.
- On a first visit, the site follows your OS `prefers-color-scheme` setting (dark if unset).
- An inline script applies the theme before render, so there is no flash of the wrong palette.
- Theme colors live as CSS variables in `src/app/globals.css`; Tailwind tokens (`bg-ink-*`, `text-parchment`, `text-gold-*`, etc.) point at those variables, so every page and component switches together. Element marker colors are themed too.

Optional: set `NEXT_PUBLIC_REPO_URL` to your repository URL to show a GitHub link in the header.

```bash
NEXT_PUBLIC_REPO_URL=https://github.com/<your-user>/<your-repo> npm run dev
```

## Project structure

```
src/
  app/                 # route pages (App Router)
    nations/[slug]/    # one page per nation
    knights/[slug]/    # one page per Rune Knight
    classes/[slug]/    # one page per class
    monsters/[slug]/   # one page per monster
    ...
  components/          # header, sidebar, search, browse/filter tables, prose renderer
  data/                # JSON datasets + authored prose content + sources list
  lib/                 # types, data helpers, navigation config
```

## Sources

All game data was adapted from these community documents. The original guides were read through archived copies on the Internet Archive because the live GameFAQs pages are bot-protected.

| Source | Author | Used for |
| --- | --- | --- |
| [Brigandine FAQ/Strategy Guide (3750)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/3750) | Scott Ong (SOng) | Items, castles, maps, secrets, tips |
| [Brigandine FAQ/Walkthrough (58640)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/58640) | supermania23 | Rulers, classes, items, event lists |
| [Character FAQ (21032)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/21032) | Gourry & Evil R. | Rune Knights, classes, spells, mechanics, countries |
| [Game Script (47886)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/47886) | Gourry | Story reference |
| [Brigandine FAQ (3749)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/3749) | Dosferra | Basics, units, spells, items |
| [Brigandine FAQ (3746)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/3746) | Dhan Samson | Monsters, story, endings, quests |
| [Brigandine FAQ (3748)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/3748) | Zhou Tai An (Kain) | Basics, gameplay, Esgares unlock |
| [The Unorthodox Guide (3751)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/3751) | Wong Chun Houe & Xu Yang'en | Strategy tips, classes, spells |
| [Monster FAQ (3752)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/3752) | Stewart Vachal | Monster data |
| [Quests FAQ (3753)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/3753) | Anthony Nguyen (Luxion) | Quests |
| [Recruitment Guide (58962)](https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/58962) | Leland3 | Recruitment, secret classes, Esgares |
| [North American Instruction Manual](https://archive.org/details/Brigandine) | Atlus USA (publisher) | Primary source for Rune Power/Area, element rules, abnormal statuses, terrain and battle rules |
| [Brigandine Wiki](https://brigandine.fandom.com/wiki/Brigandine:_The_Legend_of_Forsena) | Brigandine Wiki contributors | Monster stats, class data, status effects, developer credits, manual quotations |
| [Brigandine (video game)](https://en.wikipedia.org/wiki/Brigandine_(video_game)) | Wikipedia contributors | Overview, gameplay summary, plot, Grand Edition |

The two additions above are **game-specific only**. The instruction manual is a primary source published with the game. The Fandom wiki is a community wiki: its character and monster entries were cross-checked against the GameFAQs data before anything was used here (for example, Lance's starting stats and the Angel's Rune Cost/movement matched exactly). Where the manual and an older FAQ disagree on elemental multipliers, both are presented with their source rather than silently merged.

The full list, with archive links and exactly what was taken from each document, is also available in the app at `/sources`.

## License & legal notes

- **Code:** [MIT License](LICENSE). Fork it, modify it, host it — just keep the license and attribution.
- **Guide-derived text:** summarized and paraphrased from the works of the authors listed above, credited on the Sources page and throughout the site. The original FAQ authors retain all rights to their writing. No full FAQ document is reproduced here.
- **Game:** *Brigandine: The Legend of Forsena* is copyright Hearty Robin and Atlus. This project is unofficial, non-commercial, and not affiliated with or endorsed by the copyright holders. No game assets are included.
- **Wikipedia text:** used under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); paraphrased and credited.

## Contributing

Pull requests are welcome. Typical improvements: correcting parsed stats, adding a missing quest, better prose, accessibility fixes, or translations. When adding data, please cite the source in `src/data/sources.json` and keep the JSON shape defined in `DATA-SCHEMA.md`.

## Why this exists

The intent is to make a durable, readable reference that is safe to keep in a public GitHub repository: original code, clearly attributed data, no scraped images, and no dependency on a single third-party site being online.
