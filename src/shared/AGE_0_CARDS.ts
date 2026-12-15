import type { AgeCard } from "./AgeCard";

export const AGE_0_CARDS: ReadonlyArray<AgeCard> = [
  {
    card: 1,
    techs: [
      { name: "Learning", effect: "Ability: -1 Influence +1 Food (limit 1)", unlocks: [] },
      { name: "Scanning Nature", effect: "Experimenting +1 Skill", unlocks: [] },
      { name: "Curiosity", effect: "Experimenting +2 Food", unlocks: [] },
    ],
  },
  {
    card: 2,
    techs: [
      { name: "Throwing", effect: "When attacked the attacker receives -1 Health", unlocks: [] },
      { name: "Picking Up Items", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Hand Using", effect: "Skill +1 Food", unlocks: [] },
    ],
  },
  {
    card: 3,
    techs: [
      { name: "Greens Eating", effect: "Leafy Greens +1 Food", unlocks: [] },
      { name: "Migration", effect: "Scouting +1 Food", unlocks: [] },
      { name: "Walking Upright", effect: "Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 4,
    techs: [
      { name: "Animal Matter", effect: "Opportunity +1 Opportunity", unlocks: [] },
      { name: "Carrion Eating", effect: "When you receive a discovery card +1 Food", unlocks: [] },
      { name: "Egg Eating", effect: "When [Human] moved from food +1 Food", unlocks: [] },
    ],
  },
  {
    card: 5,
    techs: [
      { name: "Rain Cover", effect: "Health +1 Health", unlocks: [] },
      {
        name: "Making Nests",
        effect: "Skill connected to your home terrain +1 Skill",
        unlocks: [],
      },
      { name: "Berry Eating", effect: "Berries +1 Food", unlocks: [] },
    ],
  },
  {
    card: 6,
    techs: [
      { name: "Tracking", effect: "Hunting +1 Food", unlocks: [] },
      {
        name: "Learning Animals",
        effect: "Herds +1 Food and Hunting connected to Herds +1 Food",
        unlocks: [],
      },
      { name: "Scouting", effect: "Scouting +1 hex and +1 Food", unlocks: [] },
    ],
  },
  {
    card: 7,
    techs: [
      { name: "Different Sounds", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Body Language", effect: "Master: increase Action count by 1", unlocks: [] },
      { name: "Mating Call", effect: "Birth +1 Food", unlocks: [] },
    ],
  },
  {
    card: 8,
    techs: [
      { name: "Group", effect: "When 2 of your [Human] were connected +1 Food", unlocks: [] },
      { name: "Sociality", effect: "Morale +1 Morale", unlocks: [] },
      { name: "Parental Care", effect: "Birth +1 Food", unlocks: [] },
    ],
  },
  {
    card: 9,
    techs: [
      { name: "Digging", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Tubers Eating", effect: "Tubers +1 Food", unlocks: [] },
      { name: "Eating Earth", effect: "Master: Health +1 Health", unlocks: [] },
    ],
  },
  {
    card: 10,
    techs: [
      { name: "Storing Food", effect: "Increase Food limit by 3", unlocks: [] },
      { name: "Using Tools", effect: "Master: Production +1 Skill (+1 Food)", unlocks: [] },
      { name: "Nut Eating", effect: "Nuts +1 Food", unlocks: [] },
    ],
  },
  {
    card: 11,
    techs: [
      { name: "Eating Legumes", effect: "Legumes +1 Food", unlocks: [] },
      { name: "Nomadic Life", effect: "When 2 [Human] moved +1 Food", unlocks: [] },
      { name: "Wide Diet", effect: "Ability: tap [Human] +2 Food", unlocks: [] },
    ],
  },
  {
    card: 14,
    techs: [
      { name: "The Unknown", effect: "Can hold 1 discovery card more", unlocks: [] },
      { name: "Nature Worship", effect: "Master: Morale +1 Morale", unlocks: [] },
      { name: "Awe of Nature", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 15,
    techs: [
      { name: "Social Image", effect: "Morale +1 Morale", unlocks: [] },
      { name: "Sharing Food", effect: "When starved +1 Food", unlocks: [] },
      { name: "Fruit Eating", effect: "Fruits +1 Food", unlocks: [] },
    ],
  },
  {
    card: 20,
    techs: [
      { name: "Spear", effect: "Skill +1 Food", unlocks: [] },
      { name: "Sharpening", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Making Tools", effect: "Every mastering +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 21,
    techs: [
      { name: "Harpoon", effect: "Master: Skill +1 Skill", unlocks: [] },
      { name: "Spearfishing", effect: "Waterbody +1 Food", unlocks: [] },
      { name: "Seafood Eating", effect: "When [Human] moved into Waterbody +1 Food", unlocks: [] },
    ],
  },
  {
    card: 22,
    techs: [
      { name: "Herbal Remedy", effect: "Health +1 Health", unlocks: [] },
      { name: "Learning Plants", effect: "Experimenting +2 Food", unlocks: [] },
      { name: "Mushroom Eating", effect: "Mushrooms +1 Food", unlocks: [] },
    ],
  },
  {
    card: 24,
    techs: [
      { name: "Handaxe", effect: "Master: Production +1 Skill (+1 Food)", unlocks: [] },
      { name: "Knapping", effect: "Skill connected to Mountain +1 Skill", unlocks: [] },
      { name: "Hammerstone", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 36,
    techs: [
      { name: "Honey", effect: "Skill +1 Food", unlocks: [] },
      { name: "Wound Closure", effect: "Health +1 Health", unlocks: [] },
      { name: "Insect Eating", effect: "Ability: -1 Action +1 Food (limit 1)", unlocks: [] },
    ],
  },
  {
    card: 37,
    techs: [
      { name: "Adornment", effect: "Master: Culture +1 Culture", unlocks: [] },
      { name: "Shiny Things", effect: "Morale +1 Morale", unlocks: [] },
      { name: "Water Sense", effect: "Health connected to Waterbody +1 Health", unlocks: [] },
    ],
  },
  {
    card: 51,
    techs: [
      { name: "Food Chopping", effect: "Skill +1 Food", unlocks: [] },
      { name: "Chopping Tool", effect: "Master: Skill +1 Skill", unlocks: [] },
      {
        name: "Volcanic Rock",
        effect: "Opportunity connected to Mountain +1 Opportunity",
        unlocks: [],
      },
    ],
  },
  {
    card: 73,
    techs: [
      { name: "Amusement", effect: "Morale +1 Morale", unlocks: [] },
      {
        name: "Sense of Humor",
        effect: "Master: when 2 of your [Human] were connected +1 Culture",
        unlocks: [],
      },
      { name: "Joy", effect: "Birth +1 Food", unlocks: [] },
    ],
  },
];
