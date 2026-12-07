import knightsJson from "@/data/knights.json";
import monstersJson from "@/data/monsters.json";
import classesJson from "@/data/classes.json";
import spellsJson from "@/data/spells.json";
import itemsJson from "@/data/items.json";
import nationsJson from "@/data/nations.json";
import questsJson from "@/data/quests.json";
import sourcesJson from "@/data/sources.json";
import type {
  Knight, Monster, CharacterClass, Spell, Item, Nation, Quest, Source,
} from "@/lib/types";

export const knights = knightsJson as Knight[];
export const monsters = monstersJson as Monster[];
export const classes = classesJson as CharacterClass[];
export const spells = spellsJson as Spell[];
export const items = itemsJson as Item[];
export const nations = nationsJson as Nation[];
export const quests = questsJson as Quest[];
export const sources = sourcesJson as Source[];

// Theme-aware element colors (CSS variables defined in globals.css).
export const elementColors: Record<string, string> = {
  Red: "var(--el-red)",
  Blue: "var(--el-blue)",
  Green: "var(--el-green)",
  White: "var(--el-white)",
  Black: "var(--el-black)",
  Neutral: "var(--el-neutral)",
};

export function nationHref(slug: string) {
  return `/nations/${slug}`;
}

export function knightHref(slug: string) {
  return `/knights/${slug}`;
}

export function classHref(slug: string) {
  return `/classes/${slug}`;
}

export function monsterHref(slug: string) {
  return `/monsters/${slug}`;
}

export function formatValue(v: number | null | undefined, suffix = "") {
  return v === null || v === undefined ? "—" : `${v}${suffix}`;
}
