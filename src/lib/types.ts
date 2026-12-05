export type Nation = {
  slug: string;
  name: string;
  ruler: string;
  color: string;
  difficulty: string;
  background: string;
  location: string;
  startingKnights: string[];
  storyKnights: string[];
  startingCastles: string[];
  startingMana: number | null;
  promotedMonsters: string[];
  strategy: string;
  castles: Castle[];
};

export type Castle = {
  name: string;
  income: number;
  summons: string[];
  note: string;
};

export type KnightStats = {
  hp: number | null;
  mp: number | null;
  str: number | null;
  int: number | null;
  agi: number | null;
  atk: number | null;
  def: number | null;
};

export type Knight = {
  slug: string;
  name: string;
  nation: string;
  isRuler: boolean;
  startingClass: string;
  startingLevel: number | null;
  elements: string[];
  runePower: number | null;
  runeArea: number | null;
  runeGrowth: string;
  stats: KnightStats;
  promotedClass: string | null;
  promotedLevel: number | null;
  promotedStats: KnightStats & { runePower: number | null };
  startingMonsters: string[];
  background: string;
  assessment: string;
};

export type MonsterAttack = {
  name: string;
  range: string;
  ground: string | null;
  sky: string | null;
  mp: number | null;
  note: string;
};

export type Monster = {
  slug: string;
  name: string;
  family: string;
  requirements: string;
  runeCost: number | null;
  spells: string[];
  move: string | null;
  attacks: MonsterAttack[];
  special: string[];
  notes: string;
};

export type CharacterClass = {
  slug: string;
  name: string;
  gender: string;
  tier: number;
  elements: string[];
  attacks: string[];
  spells: string[];
  classChanges: string[];
  baseAtk: number | null;
  baseDef: number | null;
  growth: { hp: string | null; mp: string | null; str: string | null; int: string | null; agi: string | null };
  comments: string;
};

export type Spell = {
  slug: string;
  name: string;
  element: string;
  mp: number | null;
  power: number | null;
  range: string;
  description: string;
  notes: string;
};

export type Item = {
  slug: string;
  name: string;
  category: string;
  effect: string;
  notes: string;
  classes?: string[];
};

export type Quest = {
  slug: string;
  name: string;
  reward: string;
  conditions: string;
  notes: string;
};

export type Source = {
  id: string;
  title: string;
  author: string;
  version: string | null;
  date: string | null;
  url: string;
  archiveUrl: string | null;
  usedFor: string[];
};

export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  note?: string;
};

export type ContentPage = {
  title: string;
  description: string;
  sections: ContentSection[];
};
