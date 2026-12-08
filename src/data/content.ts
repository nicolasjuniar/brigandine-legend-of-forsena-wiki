import type { ContentPage } from "@/lib/types";

export const content: Record<string, ContentPage> = {
  gameplay: {
    title: "Gameplay & Mechanics",
    description:
      "Brigandine blends a monthly grand-strategy layer with small hexagonal tactical battles. This page explains the rules that govern both layers.",
    sections: [
      {
        heading: "The two phases",
        paragraphs: [
          "Each in-game month is one turn. The month is split into an Organize phase and an Attack phase. During Organize you move knights and monsters between castles, reassign monsters between troops, summon new monsters, equip or use items, change a knight's class, promote monsters, and send knights on quests.",
          "During Attack you send troops from your castles into adjacent enemy castles. At most three troops from a side can fight in a single battle; any additional troops that arrive are held in reserve. Battles resolve immediately after the Organize phase ends.",
        ],
      },
      {
        heading: "Mana, summoning and upkeep",
        paragraphs: [
          "Every castle generates mana at the start of a turn, which is added to your nation's reserve. Summoning a monster costs mana, and every monster consumes mana each turn as upkeep. If upkeep outpaces income, delete surplus monsters or capture more castles. Monster promotions are also available: some require a level threshold, others require a specific item.",
        ],
      },
      {
        heading: "Rune Power and troops",
        paragraphs: [
          "A troop consists of one Rune Knight leading up to several monsters. The knight's Rune Power is the budget available for the monsters in that troop; each monster has its own Rune Cost. A weak knight with high Rune Power is often more valuable than a strong knight with low Rune Power. Knights also have a Rune Area: monsters fighting outside their leader's area are weaker and much easier for the enemy to capture.",
          "Only Rune Knights can occupy and defend castles. Monsters left in a castle without a knight are lost when that castle falls.",
        ],
      },
      {
        heading: "Battle rules",
        paragraphs: [
          "Battles are fought on a hexagonal grid, one unit per hex. Each unit normally acts once per round, and all units of the same troop act in sequence. An action is usually movement followed by a physical attack, or a spell or special attack. Spells cannot be cast after moving, though some special attacks can.",
          "The attacker has twelve turns to win by defeating every enemy troop. A troop is defeated when its leader falls to 0 HP or retreats. If a nation's ruler falls or retreats, all other knights of that nation retreat as well. Failure to win within twelve turns forces all attacking knights to retreat.",
        ],
      },
      {
        heading: "Damage, accuracy and critical hits",
        paragraphs: [
          "Physical damage is essentially the attacker's ATK minus the target's DEF. Magic damage is the caster's INT plus the spell's base power minus the target's INT. Hit rate is the attacker's AGI plus a base hit rate (usually around 98) minus the defender's AGI. Halo guarantees a physical hit, and offensive magic always hits. Critical hits deal about 25% more damage and are applied after elemental modifiers.",
          "Terrain modifies accuracy and evasion: castles grant roughly +15% evasion, forests +10%, and mountains +15%. Ground units suffer in water, while blue monsters gain substantial bonuses there. Flying units ignore terrain modifiers but ground units take a 20% penalty when attacking them.",
        ],
      },
      {
        heading: "Elements",
        paragraphs: [
          "There are five elements: red, blue, green, white and black. Red and blue oppose each other, and white and black oppose each other; green has no opposing element. Hitting an opposing element applies a multiplier based on how many spheres of that element the attacker has (about 1.25x, 1.33x or 1.41x for one, two or three spheres).",
          "Hitting a unit that shares your element reduces damage according to the target's sphere count (about 0.76x, 0.67x or 0.56x). Opposing and same-element bonuses can cancel each other out. The strength of a spell's element also varies; Divine Ray is three white, while Holy Word is two white, for example.",
          "The original North American instruction manual describes three levels per element, shown as colored spheres on the status screen: an attack against an opposing element adds 20% damage with two spheres or 30% with three, while an attack from a matching element is reduced by 20% or 30%. The more detailed multipliers above come from the character FAQ, which notes that some of its mechanics were documented for Grand Edition and may differ from the original release.",
        ],
      },
      {
        heading: "Status effects and quests",
        paragraphs: [
          "Status success is based on the caster's INT plus a base status chance minus the target's INT. Friendly statuses such as Protect, Power, Flight, Accel, Halo and React always succeed. Some classes and monsters have innate status resistance.",
          "The instruction manual gives the original status rules: a petrified unit cannot act and has DEF 150, and only Cure removes the condition; poison removes one eighth of the unit's HP per turn, up to 199 HP total; a charmed unit attacks its own allies and earns no experience while doing so; silence blocks magic; and statuses clear when the unit leaves the battle map.",
          "Units standing on a castle recover 100 HP per turn. A Rune Knight reduced to 0 HP retreats to the nation's capital and must skip one turn, while monsters left behind become the winner's monsters.",
          "Quests take a knight out of action for an unpredictable number of months. They can yield items, stat boosts, monsters, or even new knights, but they also leave your borders exposed. Send a spare knight, not your ruler.",
        ],
        note: "Some mechanical details were documented for Brigandine: Grand Edition and may differ slightly in the original PlayStation release.",
      },
    ],
  },

  story: {
    title: "Story",
    description: "The coup in Almekia and the war that follows across the continent of Forsena.",
    sections: [
      {
        heading: "The coup",
        paragraphs: [
          "In the year 215 of the Sacred King Calendar, Admiral Zemeckis, commander of Almekia's army, is falsely accused of treason. Influenced by Cador, the knight known as the Death Knight, Zemeckis assassinates King Henguist and declares himself emperor. Almekia becomes the Esgares Empire.",
          "Prince Lance, heir to the Almekian throne, flees to the neighboring kingdom of Padstow with the knights who remained loyal. King Coel of Padstow poses a question to Lance and his own son Meleagant: what makes a good ruler? Meleagant answers authority; Lance answers trust. Coel accepts Lance's answer and abdicates in his favor, making Padstow the base of the exiled prince — New Almekia.",
        ],
      },
      {
        heading: "A continent at war",
        paragraphs: [
          "The remaining nations of Forsena are drawn into the conflict. Norgard, crippled by an earlier war with Almekia, sees an opportunity in the chaos. Leonia, normally neutral, declares war after an insult at a conference. Caerleon, loyal to the old crown, allies itself with New Almekia. Iscalio follows the erratic whims of the Mad Monarch Dryst.",
          "Lance's goal is to reclaim his birthright and unite Forsena. Each nation has its own reasons for fighting, and the player experiences the war from the perspective of the nation they choose. Conquering the entire continent within the time limit ends the game.",
        ],
      },
      {
        heading: "Bulnoil and the truth",
        paragraphs: [
          "Rumors point to a magician named Bulnoil as the force behind the unrest. Knights encountered on quests and in conversation gradually reveal that the war has deeper roots than a simple succession dispute, and that Cador's role is more significant than it first appeared.",
        ],
      },
      {
        heading: "Development and credits",
        paragraphs: [
          "Hearty Robin developed Brigandine, with Yoichi Kawade as director, designer and lead programmer. The music was composed by Yumiko Mori, Atsushi Noguchi and Yusuke Yada. Atlus published the game in North America in November 1998.",
          "The game's credits also list Kimiaki Saito and Satoshi Matsui as planners and character designer Yukitoshi Hotani. The full staff list is transcribed on the community wiki credited on the Sources page, which also hosts manual scans and quotes from the in-game 'Records of History'.",
        ],
        note: "A full game script is available from the archived GameFAQs collection listed on the Sources page.",
      },
    ],
  },

  secrets: {
    title: "Secrets & Unlocks",
    description: "Hidden nations, secret classes and notable unlock conditions.",
    sections: [
      {
        heading: "Playing as the Esgares Empire",
        paragraphs: [
          "Esgares is a secret nation: the empire ruled by Emperor Zemeckis. It is not selectable normally, and it cannot recruit quest knights. It starts surrounded by enemies with many borders to defend, so it is the hardest nation to play.",
          "The commonly reported unlock is a button combination entered at the ruler or general-select screen: hold R1 + L2 and press Start when the difficulty prompt appears. Sources disagree on the exact combination — some guides list L1 + R2 + Start or L2 + R1 + Start — so try the variants if the first does not work.",
        ],
      },
      {
        heading: "Secret classes",
        paragraphs: [
          "The Ninja class is a hidden class with black and green elements and access to Weakness, Accel and Paralyze. Its promotion is the Ninja Master. Requirements vary by character; the Recruitment Guide on GameFAQs documents the conditions for each knight.",
          "Lance can become a King after specific story events: the ruler must reach level 30, the continent must be conquered, and Esgares must be defeated last. The King class gains the Geno-Flame spell and an extra red element sphere.",
          "Dryst can become a Super Tyrant at level 30, one of the unique ruler classes found in the game data.",
        ],
      },
      {
        heading: "Other notable conditions",
        paragraphs: [
          "Defeating a nation awards knights from that nation; which knights you receive depends on whether you or a rival country struck the final blow. Certain characters, such as Schutleis, join only after a specific battle event, and the Rand family can be recruited by arranging meetings between siblings on the battlefield.",
        ],
        note: "These unlocks are documented in the GameFAQs Recruitment Guide and FAQ/Walkthroughs credited on the Sources page.",
      },
    ],
  },

  walkthrough: {
    title: "Strategy Guide",
    description: "General advice for conquering Forsena, plus how to approach each nation.",
    sections: [
      {
        heading: "Early game",
        paragraphs: [
          "Fortify your borders first. Place at least three knights in each border castle, then take adjacent enemy castles one at a time. Check each castle's summon list and income: high-income castles fuel your mana economy, while choke-point castles keep enemies out.",
          "Feed kills to knights you want to level. A knight guarding a castle alone can earn a large defense bonus in experience. Monsters with petrify or paralysis are excellent for setting up safe kills for your ruler.",
        ],
      },
      {
        heading: "Building an army",
        paragraphs: [
          "A sample 600 Rune Power formation from the monster FAQ uses two Dragons for breath attacks, a Hydra, two Mandrakes for paralysis, three Centaurs for ranged attacks against leaders, a Pixie for Protect, and four Unicorns for healing. Put durable monsters in front, ranged units behind, and healers in the back.",
          "Match elements to your targets. Leonia is weak to black-element attacks, while red and blue units counter each other. Keep at least one healer and one status caster in every stack.",
        ],
      },
      {
        heading: "Quest management",
        paragraphs: [
          "Quests are worth running, but never send a knight you need immediately. Outcomes include stat increases, items, monsters, new knights, and temporary injuries. Several recruitment chains require a specific knight to be questing at a particular time — see the Quests page.",
        ],
      },
      {
        heading: "Choosing a nation",
        paragraphs: [
          "Caerleon and New Almekia are the gentlest starting nations thanks to early alliances and strong knight rosters. Leonia is a balanced middle ground. Norgard has many borders and is hard to defend. Iscalio is isolated and aggressive, and Esgares is intentionally punishing.",
          "Each nation page lists its starting castles, mana, knights, promoted monsters and castle-by-castle notes.",
        ],
      },
    ],
  },

  recruitment: {
    title: "Recruitment",
    description: "How knights join your nation: quests, battle events, story events and conquest.",
    sections: [
      {
        heading: "Four ways to gain knights",
        paragraphs: [
          "Knights fall into four groups: event knights unique to a particular nation, quest knights recruited after meeting requirements while questing, battle-event knights recruited through specific battlefield encounters, and knights awarded when a country is defeated.",
        ],
      },
      {
        heading: "Quest knights",
        paragraphs: [
          "Aldis, Cortina, Hyude, Limlight, Dogal, Cathleen, Klauques, Layoneil, Balder, Shiraha, Mira, Millet, Rain, Rangunius and Carmine are the best-known quest knights. Most are recruited by sending a knight on a quest from a certain month onward, with a random chance of success. Some require earlier events: Limlight follows Hyude, Rangunius follows Rain, and Carmine follows Mira and Millet.",
          "Shiraha, Mira and Millet, Rain and Rangunius depend on Esgares being destroyed. Esgares itself can only recruit Carmine.",
        ],
      },
      {
        heading: "Battle and story events",
        paragraphs: [
          "Schutleis joins the first nation to capture a castle from Esgares. The Rand family — Miguel, Liguel and Castor — can be recruited when siblings meet in battle. New Almekia gains Glauze, Alsace and Halley through story events; Norgard gains Morholt and Luintail; Caerleon gains Millia, Eloute, Gush and Lecarra through a quest chain.",
        ],
      },
      {
        heading: "After a conquest",
        paragraphs: [
          "When you destroy a nation you recruit two of its knights — for example Carlota and Loufal from New Almekia, or Fiel and Ivan from Esgares. If another nation destroys a country, you may randomly receive a different set of its knights. Soleil joins only if you already have Schutleis stationed in a castle when Esgares falls.",
        ],
      },
    ],
  },

  "grand-edition": {
    title: "Grand Edition",
    description: "What changed in the 2000 expanded PlayStation release.",
    sections: [
      {
        heading: "Major changes",
        paragraphs: [
          "Brigandine: Grand Edition added multiplayer for up to six players and made the Esgares Empire fully playable with its own cutscenes. It also introduced a final boss after the continent is conquered.",
          "Elemental interactions were changed to a rock-paper-scissors scheme: red beats green, green beats blue, and blue beats red, while white and black still oppose each other. If an attacker occupies the defender's castle after twelve turns, the attacker now wins.",
        ],
      },
      {
        heading: "Presentation and content",
        paragraphs: [
          "Monsters can equip items. The original 3D opening was replaced by an anime opening, many dialogue scenes became anime cutscenes, 3D battle animations were simplified into faster 2D animations, and the soundtrack was substantially reworked. Japanese voice acting was added, along with new knights, classes, items and monsters.",
        ],
        note: "This wiki primarily documents the original 1998 North American release, Brigandine: The Legend of Forsena.",
      },
    ],
  },
};
