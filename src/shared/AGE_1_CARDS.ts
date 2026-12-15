import type { AgeCard } from "./AgeCard";

export const AGE_1_CARDS: ReadonlyArray<AgeCard> = [
  {
    card: 16,
    techs: [
      {
        name: "Gathering",
        effect: "Choose a food type bonus another player has for you too",
        unlocks: [],
      },
      { name: "Container", effect: "When [Human] moved to food +1 Food", unlocks: [] },
      { name: "Plant Matter", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 17,
    techs: [
      { name: "Planning", effect: "While escaping you can choose direction", unlocks: [] },
      { name: "Reasoning", effect: "Experimenting +1 Skill", unlocks: [] },
      { name: "Counting", effect: "Trade +1 Skill", unlocks: ["trade"] },
    ],
  },
  {
    card: 18,
    techs: [
      { name: "Oral Lore", effect: "Influence +1 Culture", unlocks: [] },
      { name: "Myths", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Mysticism", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 19,
    techs: [
      { name: "Elder Consult", effect: "Ability: -1 Influence +1 Food (limit 1)", unlocks: [] },
      {
        name: "Egalitarianism",
        effect: "While you have no leader you receive +1 Food each turn",
        unlocks: [],
      },
      { name: "Morality", effect: "Morale +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 23,
    techs: [
      { name: "Blowpipe", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Poison Tips", effect: "Master: Hunting +1 Food", unlocks: [] },
      { name: "Herbal Mixture", effect: "Health +1 Health", unlocks: [] },
    ],
  },
  {
    card: 25,
    techs: [
      { name: "Fire Control", effect: "Master: Skill +1 Skill", unlocks: [] },
      { name: "Fire Cult", effect: "Culture +1 Culture", unlocks: [] },
      {
        name: "Fire",
        effect: "Choose one: Health +1 Health or Opportunity +1 Opportunity",
        unlocks: [],
      },
    ],
  },
  {
    card: 26,
    techs: [
      {
        name: "Spirit World",
        effect: "Morale connected to your home terrain +1 Morale",
        unlocks: [],
      },
      { name: "Afterlife", effect: "Morale +1 Morale", unlocks: [] },
      { name: "Grief", effect: "When attacked +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 28,
    techs: [
      { name: "Mythology", effect: "Master: Culture +1 Culture", unlocks: [] },
      { name: "Symbols", effect: "Ability: -1 Influence +1 Culture (limit 1)", unlocks: [] },
      { name: "Art", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 32,
    techs: [
      {
        name: "Warriors",
        effect: "Increase Influence count by 1 once you have [Warrior]",
        unlocks: ["Warrior"],
      },
      { name: "Club", effect: "+1 Strength", unlocks: [] },
      { name: "Weapons", effect: "Every train: +1 Influence +1 Action", unlocks: [] },
    ],
  },
  {
    card: 33,
    techs: [
      { name: "Drying Food", effect: "Master: increase Action count by 1", unlocks: [] },
      {
        name: "Preservative",
        effect: "Choose one: Health +1 Health or increase Food limit by 3",
        unlocks: [],
      },
      { name: "Storage Pit", effect: "Increase Food limit by 3", unlocks: [] },
    ],
  },
  {
    card: 38,
    techs: [
      { name: "Music", effect: "Ability: -1 Action +1 Culture (limit 1)", unlocks: [] },
      { name: "Flute", effect: "Master: Culture +1 Culture", unlocks: [] },
      { name: "Singing", effect: "Experimenting +1 Food", unlocks: [] },
    ],
  },
  {
    card: 42,
    techs: [
      { name: "Fire Hardening", effect: "Master: Skill +1 Skill", unlocks: [] },
      { name: "Roasting", effect: "Increase Food limit by 3", unlocks: [] },
      {
        name: "Cooking Food",
        effect: "Master: choose one: Hunting +1 Food or Health +1 Health",
        unlocks: [],
      },
    ],
  },
  {
    card: 43,
    techs: [
      { name: "Sewing", effect: "Ability: -1 Action +1 Skill (limit 1)", unlocks: [] },
      { name: "Awl", effect: "Master: Skill +1 Skill", unlocks: [] },
      {
        name: "Bone Tools",
        effect: "Choose one: Culture +1 Culture or Opportunity +1 Opportunity",
        unlocks: [],
      },
    ],
  },
  {
    card: 48,
    techs: [
      {
        name: "Flint Mine",
        effect: "Production connected to Mountain +1 Morale (+1 Food)",
        unlocks: [],
      },
      { name: "Mining", effect: "Increase resource limit by 3", unlocks: [] },
      { name: "Flakes", effect: "Production +1 Food", unlocks: [] },
    ],
  },
  {
    card: 53,
    techs: [
      { name: "Melee Assault", effect: "Choose one: Hunting +1 Food or +1 Strength", unlocks: [] },
      { name: "Ambush", effect: "Ability: tap [Warrior] +1 Skill", unlocks: ["Warrior"] },
      {
        name: "Catching Animals",
        effect: "When [Warrior] moved to your home terrain +1 Food",
        unlocks: ["Warrior"],
      },
    ],
  },
  {
    card: 56,
    techs: [
      { name: "Shaman Drum", effect: "Health +1 Health", unlocks: [] },
      { name: "Percussions", effect: "Morale +1 Morale", unlocks: [] },
      { name: "Rhythm", effect: "Production +1 Morale (+1 Food)", unlocks: [] },
    ],
  },
  {
    card: 63,
    techs: [
      {
        name: "Trading",
        effect: "When no trade occurs you can draw a discovery card",
        unlocks: ["trade"],
      },
      { name: "Silent Barter", effect: "Master: Trade +1 Skill", unlocks: ["trade"] },
      { name: "Value System", effect: "Trade +1 Food", unlocks: ["trade"] },
    ],
  },
  {
    card: 67,
    techs: [
      {
        name: "Portable Water",
        effect: "One [Human] can move second time for -2 Action",
        unlocks: [],
      },
      {
        name: "Gourd Container",
        effect: "When [Human] moved from or to food +1 Food",
        unlocks: [],
      },
      { name: "Rain Collecting", effect: "Master: Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 68,
    techs: [
      {
        name: "Raft",
        effect: "Waterbody is no longer impassable (Waterbody +1 Food)",
        unlocks: [],
      },
      {
        name: "Log Bridge",
        effect: "Opportunity connected to Waterbody +1 Opportunity",
        unlocks: [],
      },
      {
        name: "Water Crossing",
        effect: "When [Human] moved from or to Waterbody +1 Food",
        unlocks: [],
      },
    ],
  },
  {
    card: 69,
    techs: [
      {
        name: "Cave Settling",
        effect: "Settlement connected to Mountain +1 Food",
        unlocks: ["settlement"],
      },
      { name: "Rock Shelters", effect: "Health +1 Health", unlocks: [] },
      {
        name: "Life on Ground",
        effect: "Choose one: hex recovery costs 0 Culture or Opportunity +1 Opportunity",
        unlocks: ["hex recovery"],
      },
    ],
  },
  {
    card: 104,
    techs: [
      {
        name: "Band",
        effect: "Increase Influence count by 1 once you have 3 [Human]",
        unlocks: [],
      },
      { name: "Language", effect: "Trade +1 Opportunity", unlocks: ["trade"] },
      { name: "Words", effect: "Experimenting +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 152,
    techs: [
      { name: "Water Birth", effect: "Birth +1 Health", unlocks: [] },
      { name: "Infection Remedy", effect: "Master: Health +1 Health", unlocks: [] },
      { name: "Cleaning Wounds", effect: "Health +1 Health", unlocks: [] },
    ],
  },
];
