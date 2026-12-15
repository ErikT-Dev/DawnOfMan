import type { AgeCard } from "./AgeCard";

export const AGE_6_CARDS: ReadonlyArray<AgeCard> = [
  {
    card: 113,
    techs: [
      { name: "Heavy Shield", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Iron Weapons", effect: "Master: +1 Strength (can be mastered twice)", unlocks: [] },
      { name: "Sword", effect: "Attack +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 117,
    techs: [
      { name: "Iron Tools", effect: "Ability: -1 Action +1 Skill (limit 1)", unlocks: [] },
      { name: "Iron", effect: "Opportunity +1 Opportunity", unlocks: [] },
      { name: "Iron Ore Mine", effect: "Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 121,
    techs: [
      { name: "Writing", effect: "Experimenting +1 Skill", unlocks: [] },
      { name: "Symbol System", effect: "Ability: -1 Influence +1 Action (limit 1)", unlocks: [] },
      { name: "Administration", effect: "Lower upkeep level by 1", unlocks: [] },
    ],
  },
  {
    card: 124,
    techs: [
      { name: "Water System", effect: "Master: Health +2 Health", unlocks: [] },
      {
        name: "Cellars",
        effect: "Choose one: Morale +1 Morale or increase Food limit by 3",
        unlocks: [],
      },
      { name: "Wine", effect: "Morale +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 128,
    techs: [
      { name: "Trade Routes", effect: "Trade range +2", unlocks: ["trade"] },
      { name: "Merchant Bank", effect: "Increase resource limit by 3", unlocks: [] },
      { name: "Merchant", effect: "Trade +1 Morale", unlocks: ["trade"] },
    ],
  },
  {
    card: 129,
    techs: [
      {
        name: "City State",
        effect: "Increase Influence count by 1 once you have city",
        unlocks: ["city"],
      },
      {
        name: "Palace",
        effect: "When [Leader] was connected to settlement +1 Morale +1 Culture",
        unlocks: ["settlement", "Leader"],
      },
      {
        name: "Monarchy",
        effect: "[Leader] and all [Human] connected to [Leader] +1 Strength",
        unlocks: ["Leader"],
      },
    ],
  },
  {
    card: 130,
    techs: [
      { name: "Terror Power", effect: "Master: increase Influence count by 1", unlocks: [] },
      {
        name: "Warfare",
        effect: "One [Warrior] can move second time for -2 Action",
        unlocks: ["Warrior"],
      },
      { name: "Soldiers", effect: "Master: +1 Strength", unlocks: [] },
    ],
  },
  {
    card: 131,
    techs: [
      { name: "Alphabet", effect: "Ability: -1 Action +1 Culture (limit 3)", unlocks: [] },
      {
        name: "Mathematics",
        effect: "Master: choose one: Skill +1 Skill or increase Action count by 1",
        unlocks: [],
      },
      { name: "Library", effect: "Experimenting +1 Health", unlocks: [] },
    ],
  },
  {
    card: 134,
    techs: [
      { name: "Priesthood", effect: "Ability: -1 Influence +1 Culture (limit 1)", unlocks: [] },
      { name: "Incense", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Cleansing Space", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 135,
    techs: [
      {
        name: "Horse Messenger",
        effect: "Ability: -1 Action +1 Morale or +1 Opportunity (limit 1)",
        unlocks: [],
      },
      { name: "Cavalry", effect: "Master: +1 Strength", unlocks: [] },
      {
        name: "Horseback Riding",
        effect: "One [Human] can move second time for -1 Action",
        unlocks: [],
      },
    ],
  },
  {
    card: 136,
    techs: [
      { name: "Craftsmanship", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Material Gather", effect: "Opportunity +1 Opportunity", unlocks: [] },
      { name: "Food Producing", effect: "Food +1 Food", unlocks: [] },
    ],
  },
  {
    card: 139,
    techs: [
      { name: "Court", effect: "Ability: -1 Influence +1 Morale (limit 1)", unlocks: [] },
      { name: "Clay Tablet", effect: "Opportunity +1 Opportunity", unlocks: [] },
      { name: "Code of Laws", effect: "Master: Morale +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 140,
    techs: [
      { name: "Strategies", effect: "Master: +1 Strength", unlocks: [] },
      {
        name: "Mapping",
        effect: "One [Warrior] can move second time for -2 Action",
        unlocks: ["Warrior"],
      },
      { name: "Parchment", effect: "Experimenting +1 Health", unlocks: [] },
    ],
  },
  {
    card: 141,
    techs: [
      { name: "Entertainment", effect: "Ability: -1 Action +1 Morale (limit 1)", unlocks: [] },
      { name: "Festivals", effect: "Master: Culture +1 Culture", unlocks: [] },
      { name: "Polytheism", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 143,
    techs: [
      { name: "Slave Market", effect: "Trade +1 Morale", unlocks: ["trade"] },
      { name: "Slavery", effect: "Master: increase Action count by 1", unlocks: [] },
      { name: "War Capture", effect: "Attack +1 Action", unlocks: [] },
    ],
  },
  {
    card: 144,
    techs: [
      { name: "Culinary Art", effect: "Master: Morale +1 Morale", unlocks: [] },
      { name: "Luxury", effect: "Morale +1 Morale", unlocks: [] },
      {
        name: "Aristocracy",
        effect: "[Leader] and all [Human] connected to [Leader] +1 Strength",
        unlocks: ["Leader"],
      },
    ],
  },
  {
    card: 145,
    techs: [
      { name: "Heroism", effect: "+1 Strength", unlocks: [] },
      { name: "Literature", effect: "Ability: -1 Action +1 Culture (limit 1)", unlocks: [] },
      { name: "Philosophy", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 146,
    techs: [
      { name: "Cheese", effect: "Ability: -2 Food +1 Morale (limit 1)", unlocks: [] },
      { name: "Yogurt", effect: "Master: Food +1 Food", unlocks: [] },
      { name: "Dairy Products", effect: "Food +1 Food", unlocks: [] },
    ],
  },
  {
    card: 147,
    techs: [
      {
        name: "Religious Leader",
        effect: "When [Leader] was connected to settlement +1 Culture",
        unlocks: ["settlement", "Leader"],
      },
      { name: "Religious Power", effect: "Master: increase Influence count by 1", unlocks: [] },
      {
        name: "Human Sacrifice",
        effect: "Ability: -1 Influence +1 Culture (limit 1)",
        unlocks: [],
      },
    ],
  },
  {
    card: 150,
    techs: [
      { name: "Lighthouse", effect: "2 trades do not cost Influence", unlocks: ["trade"] },
      {
        name: "Sea Trade",
        effect: "Choose one: trade range +1 or Trade +1 Skill",
        unlocks: ["trade"],
      },
      { name: "River Routes", effect: "All Waterbody count as trade range", unlocks: ["trade"] },
    ],
  },
  {
    card: 151,
    techs: [
      { name: "Temple", effect: "Master: Culture +2 Culture", unlocks: [] },
      { name: "Engineering", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Architecture", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
];
