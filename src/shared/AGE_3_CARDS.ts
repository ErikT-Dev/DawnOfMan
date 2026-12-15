import type { AgeCard } from "./AgeCard";

export const AGE_3_CARDS: ReadonlyArray<AgeCard> = [
  {
    card: 40,
    techs: [
      {
        name: "Earthenware",
        effect: "Master: Skill +1 Skill. Master again: Skill +1 Food",
        unlocks: [],
      },
      { name: "Bone Clay Cast", effect: "Master: Health +1 Health", unlocks: [] },
      { name: "Clay", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 44,
    techs: [
      { name: "Glazing", effect: "Ability: -1 Skill +1 Culture (limit 1)", unlocks: [] },
      { name: "Pot Decorations", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Pottery", effect: "Increase resource limit by 3", unlocks: [] },
    ],
  },
  {
    card: 45,
    techs: [
      {
        name: "Fish Settlement",
        effect: "Settlement connected to Waterbody +1 Food",
        unlocks: ["settlement"],
      },
      { name: "Bait", effect: "Ability: -1 Skill +1 Food (limit 1)", unlocks: [] },
      { name: "Fishing Hook", effect: "Master: Waterbody food hexes +1 Food", unlocks: [] },
    ],
  },
  {
    card: 46,
    techs: [
      { name: "Spearthrower", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Adze", effect: "Master: Skill +1 Skill", unlocks: [] },
      { name: "Woodworking", effect: "Master: Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 47,
    techs: [
      { name: "Tomahawk", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Axe", effect: "Master: Skill +1 Skill", unlocks: [] },
      { name: "Warclub", effect: "Master: +1 Strength", unlocks: [] },
    ],
  },
  {
    card: 54,
    techs: [
      { name: "Organizing", effect: "+1 Strength", unlocks: [] },
      {
        name: "Group Hunting",
        effect: "Hunting connected to your unit +1 Opportunity",
        unlocks: [],
      },
      {
        name: "Big Game Hunting",
        effect: "Hunting +1 Food and Hunting connected to Herds +1 Food",
        unlocks: [],
      },
    ],
  },
  {
    card: 55,
    techs: [
      { name: "Ivory", effect: "Master: Trade +1 Morale", unlocks: ["trade"] },
      { name: "Over Cliff Run", effect: "Hunting connected to Herds +1 Food", unlocks: [] },
      { name: "Tactics", effect: "One [Human] can move second time for -2 Action", unlocks: [] },
    ],
  },
  {
    card: 58,
    techs: [
      {
        name: "Chiefdom",
        effect: "Increase Influence count by 1 once you have [Leader]",
        unlocks: ["Leader"],
      },
      { name: "Chief", effect: "[Leader] second move is free", unlocks: ["Leader"] },
      {
        name: "Leadership",
        effect: "When [Leader] was connected to your unit +1 Food",
        unlocks: ["Leader"],
      },
    ],
  },
  {
    card: 60,
    techs: [
      {
        name: "Tribal Identity",
        effect: "Pay: -4 Culture, increase Influence count by 1",
        unlocks: [],
      },
      {
        name: "Hierarchy",
        effect: "[Leader] and all [Human] connected to [Leader] +1 Strength",
        unlocks: ["Leader"],
      },
      { name: "Tribe", effect: "When 2 of your [Human] were connected +2 Food", unlocks: [] },
    ],
  },
  {
    card: 61,
    techs: [
      { name: "Footwear", effect: "One [Human] can move second time for -2 Action", unlocks: [] },
      {
        name: "Buckskin Clothing",
        effect: "Master: choose one: Morale +1 Morale or Trade +1 Morale",
        unlocks: ["trade"],
      },
      { name: "Raw Hide Plaster", effect: "Master: Health +1 Health", unlocks: [] },
    ],
  },
  {
    card: 64,
    techs: [
      {
        name: "Water Rituals",
        effect: "Choose one: Culture +1 Culture or Morale +1 Morale",
        unlocks: [],
      },
      { name: "Oar", effect: "Skill +1 Skill", unlocks: [] },
      {
        name: "Logboat",
        effect: "Waterbody is no longer impassable (Waterbody +1 Food)",
        unlocks: [],
      },
    ],
  },
  {
    card: 71,
    techs: [
      { name: "Hunting Rituals", effect: "When hunted +1 Culture", unlocks: [] },
      { name: "Animism", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Spirit Guide", effect: "Morale +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 74,
    techs: [
      {
        name: "Fish Trap",
        effect: "Master: settlement connected to Waterbody +1 Food",
        unlocks: ["settlement"],
      },
      {
        name: "Woven Basket",
        effect: "Skill connected to settlement +1 Skill",
        unlocks: ["settlement"],
      },
      {
        name: "Tree Bark Basket",
        effect: "When [Human] moved from or to food +1 Food",
        unlocks: [],
      },
    ],
  },
  {
    card: 77,
    techs: [
      { name: "Hunting Dog", effect: "Hunting +1 Food", unlocks: [] },
      { name: "Dog", effect: "[Human] +1 Strength", unlocks: [] },
      { name: "Taming", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 79,
    techs: [
      { name: "Gold Ornaments", effect: "Master: Trade +1 Morale", unlocks: ["trade"] },
      { name: "Metal Working", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Gold Nuggets", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 82,
    techs: [
      { name: "Mobile Home", effect: "When 2 [Human] moved +1 Health", unlocks: [] },
      { name: "Hide Tent", effect: "Master: increase Action count by 1", unlocks: [] },
      {
        name: "Hide Boat",
        effect: "Waterbody is no longer impassable (Waterbody +1 Food)",
        unlocks: [],
      },
    ],
  },
  {
    card: 85,
    techs: [
      { name: "Shield", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Mask", effect: "Attacked enemy loses 1 Health more", unlocks: [] },
      { name: "War Chanting", effect: "Attack +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 88,
    techs: [
      {
        name: "Collective Raising",
        effect: "Choose one: Birth +1 Food or master: increase Action count by 1",
        unlocks: [],
      },
      {
        name: "Different Skills",
        effect: "When no trade occurs you can draw a discovery card and +1 craft",
        unlocks: ["trade"],
      },
      { name: "Gender Division", effect: "Master: lower upkeep level by 1", unlocks: [] },
    ],
  },
  {
    card: 97,
    techs: [
      { name: "Animal Skins", effect: "+1 Strength", unlocks: [] },
      { name: "Cannibalism", effect: "Attack +1 Food", unlocks: [] },
      { name: "Warrior Culture", effect: "Earn 1 extra experience from attack", unlocks: [] },
    ],
  },
  {
    card: 101,
    techs: [
      { name: "Archery", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Feather Ends", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Bow and Arrow", effect: "Master: Hunting +1 Food", unlocks: [] },
    ],
  },
  {
    card: 111,
    techs: [
      { name: "Cotton Cloth", effect: "Master: Morale +1 Morale", unlocks: [] },
      { name: "Blanket", effect: "Health +1 Health", unlocks: [] },
      { name: "Seasonal Life", effect: "1 free move", unlocks: [] },
    ],
  },
  {
    card: 123,
    techs: [
      { name: "Metal Money", effect: "Master: Trade +1 Culture", unlocks: ["trade"] },
      { name: "Obsidian Money", effect: "Trade +1 Skill", unlocks: ["trade"] },
      { name: "Currency", effect: "Trade costs 1 Influence less", unlocks: ["trade"] },
    ],
  },
];
