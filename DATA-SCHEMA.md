# Data schema (internal authoring spec)

All data files are JSON arrays written to `src/data/`. Slugs are lowercase, hyphenated, ASCII-only and unique within a file. Never invent numeric values: if a value is unknown or shown as `?`, use `null`. Keep prose faithful to the sources; do not copy long verbatim blocks (paraphrase, max ~25 consecutive words verbatim).

## knights.json
```json
[
  {
    "slug": "lance",
    "name": "Lance",
    "nation": "New Almekia",
    "isRuler": true,
    "startingClass": "Prince",
    "startingLevel": 1,
    "elements": ["Red"],
    "runePower": 220,
    "runeArea": 5,
    "runeGrowth": "High (6-8)",
    "stats": { "hp": 446, "mp": 161, "str": 64, "int": 63, "agi": 65, "atk": 203, "def": 121 },
    "promotedClass": "King",
    "promotedLevel": 30,
    "promotedStats": { "hp": 852, "mp": 306, "str": 108, "int": 107, "agi": 109, "atk": 296, "def": 141, "runePower": 423 },
    "startingMonsters": ["Salamander", "Clay Golem"],
    "background": "Short paraphrased bio.",
    "assessment": "Short paraphrased usefulness note from the FAQ author."
  }
]
```
`stats` values are plain integers. Strip `!` and parenthesized growth notes from numbers (put growth notes in `runeGrowth` or `assessment`).

## monsters.json
```json
[
  {
    "slug": "angel",
    "name": "Angel",
    "family": "Angel",
    "requirements": "None",
    "runeCost": 85,
    "spells": ["Heal", "Divine Ray"],
    "move": "5/5",
    "attacks": [
      { "name": "Cross Strike", "range": "1 Hex Close", "ground": "100%", "sky": "100%", "mp": null, "note": "" }
    ],
    "special": ["Flying"],
    "notes": "Short family/strategy note."
  }
]
```
For entries shown only as `Name: ?`, include the record with `runeCost: null` and empty arrays, plus `"notes": "Data not recorded in the source FAQ."`.

## classes.json
```json
[
  {
    "slug": "fighter",
    "name": "Fighter",
    "gender": "Male",
    "tier": 1,
    "elements": [],
    "attacks": ["Fighter Blade", "Power Strike"],
    "spells": [],
    "classChanges": ["Berserker", "Cavalier", "Samurai"],
    "baseAtk": 65,
    "baseDef": 95,
    "growth": { "hp": "8-12", "mp": "2-4", "str": "1-2", "int": "0-1", "agi": "0-2" },
    "comments": "Paraphrased comment."
  }
]
```
`tier` is 1, 2 or 3 (or 4 for special/ruler classes). Use `gender` values: `Male`, `Female`, `Any`.

## spells.json
```json
[
  {
    "slug": "heal",
    "name": "Heal",
    "element": "White",
    "mp": 65,
    "power": 180,
    "range": "3 Hex Range",
    "description": "Restores HP to an ally.",
    "notes": ""
  }
]
```
`power` is the base spell power integer or `null`. `description` paraphrases the source effect.

## items.json
```json
[
  {
    "slug": "talisman",
    "name": "Talisman",
    "category": "Accessory",
    "effect": "Prevents status disorders.",
    "notes": ""
  }
]
```
`category` must be one of: `Weapon`, `Accessory`, `Shield`, `Plate Mail`, `Robe`, `Helmet`, `Hat`, `Glove`, `Boot`. For weapons also include `"classes": ["Priests"]` when the source groups by class (optional).

## nations.json
```json
[
  {
    "slug": "new-almekia",
    "name": "New Almekia",
    "ruler": "Lance",
    "color": "Red",
    "difficulty": "Easy",
    "background": "Paraphrased plot summary from G1.",
    "location": "Paraphrased location text.",
    "startingKnights": ["Lance", "Gereint"],
    "storyKnights": ["Glauze", "Halley", "Alsace"],
    "startingCastles": ["Calmary", "Phazard"],
    "startingMana": 797,
    "promotedMonsters": ["Lv20 Salamander"],
    "strategy": "Paraphrased in-depth overview and tips.",
    "castles": [
      { "name": "Calmary", "income": 220, "summons": ["Dragon"], "note": "Short strategy note." }
    ]
  }
]
```
Include all seven nations described in the sources: New Almekia, Caerleon, Leonia, Norgard, Iscalio, Esgares Empire, and Old Almekia if described.

## quests.json
```json
[
  {
    "slug": "flower-girl",
    "name": "Flower from a flower girl",
    "reward": "White Lily: INT up; Red Rose: STR up; Yellow Sunflower: AGI up",
    "conditions": "Talk to the flower girl in town.",
    "notes": ""
  }
]
```
Use only quests actually described in `/tmp/brig_faqs/3753.txt` and `/tmp/brig_faqs/58962.txt`.

## sources.json
```json
[
  {
    "id": "faq-3750",
    "title": "Brigandine FAQ/Strategy Guide",
    "author": "Scott Ong (SOng)",
    "version": "1.12",
    "date": "2004-10-18",
    "url": "https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/3750",
    "archiveUrl": "https://web.archive.org/web/20190102030000/https://gamefaqs.gamespot.com/ps/196820-brigandine/faqs/3750",
    "usedFor": ["Items", "Castles", "Maps", "Secrets", "Game tips"]
  }
]
```
Include all 11 archived GameFAQs documents plus Wikipedia.
