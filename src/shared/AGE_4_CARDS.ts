import type { AgeCard } from "./AgeCard";

export const AGE_4_CARDS: ReadonlyArray<AgeCard> = [
  {
    card: 65,
    techs: [
      { name: "Fishing Net", effect: "Master: Waterbody +1 Food", unlocks: [] },
      { name: "Net", effect: "Master: Hunting +1 Food", unlocks: [] },
      { name: "Trapping", effect: "Ability: -1 Action +1 Food (limit 1)", unlocks: [] },
    ],
  },
  {
    card: 72,
    techs: [
      {
        name: "Scaffolding",
        effect: "Choose one: Opportunity +1 Opportunity or Skill +1 Skill",
        unlocks: [],
      },
      { name: "Support Column", effect: "Health connected to Skill +1 Health", unlocks: [] },
      { name: "Copper Mine", effect: "Master: Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 78,
    techs: [
      {
        name: "Silver Mine",
        effect: "Choose one: Skill +1 Skill or Morale +1 Morale",
        unlocks: [],
      },
      { name: "Gold Mine", effect: "Master: Trade +1 Morale", unlocks: ["trade"] },
      { name: "Luxury Resources", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 80,
    techs: [
      {
        name: "Copper Jewelry",
        effect: "Master: choose one: Culture +1 Culture or Trade +1 Culture",
        unlocks: ["trade"],
      },
      { name: "Copper Weapons", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Copper Tools", effect: "Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 81,
    techs: [
      {
        name: "Domestic Grain",
        effect: "Domestication range +1 and domestication costs 1 Production less",
        unlocks: ["domestication"],
      },
      { name: "Planting", effect: "Skill +1 Skill", unlocks: [] },
      {
        name: "Forest Gardening",
        effect: "Food connected to settlement +1 Food",
        unlocks: ["settlement"],
      },
    ],
  },
  {
    card: 83,
    techs: [
      { name: "Home Decoration", effect: "Culture +1 Culture", unlocks: [] },
      {
        name: "Hearth",
        effect: "Choose one: Opportunity +1 Opportunity or Health +1 Health",
        unlocks: [],
      },
      {
        name: "Water Carrying",
        effect: "Ability: -1 Action, Settlement +1 Health (limit 1)",
        unlocks: ["settlement"],
      },
    ],
  },
  {
    card: 84,
    techs: [
      {
        name: "Home Culture",
        effect: "Exhausting connected to settlement costs 1 Opportunity more",
        unlocks: ["hex exhaustion", "settlement"],
      },
      { name: "Straw Material", effect: "Opportunity +1 Opportunity", unlocks: [] },
      { name: "Mud Hut", effect: "Master: lower upkeep level by 1", unlocks: [] },
    ],
  },
  {
    card: 86,
    techs: [
      { name: "Shared Ceremony", effect: "Trade +1 Culture", unlocks: ["trade"] },
      { name: "Diplomacy", effect: "Trade range +1", unlocks: ["trade"] },
      {
        name: "Territory Claim",
        effect: "Choose one: hex exhaustion costs 0 Opportunity or Opportunity +1",
        unlocks: ["hex exhaustion"],
      },
    ],
  },
  {
    card: 90,
    techs: [
      { name: "Farming", effect: "Ability: -1 Action -1 Health +3 Food (limit 1)", unlocks: [] },
      { name: "Domestic Wheat", effect: "Master: Grains +2 Food", unlocks: [] },
      { name: "Plant Breeding", effect: "Pay: -1 Birth +1 Food per turn", unlocks: [] },
    ],
  },
  {
    card: 92,
    techs: [
      {
        name: "Woolen Clothing",
        effect: "Master: choose one: Skill +1 Skill or Morale +1 Morale",
        unlocks: [],
      },
      { name: "Wool", effect: "Opportunity +1 Opportunity", unlocks: [] },
      {
        name: "Sheep",
        effect: "Master: Food connected to settlement +1 Food",
        unlocks: ["settlement"],
      },
    ],
  },
  {
    card: 94,
    techs: [
      { name: "Horse", effect: "1 free move", unlocks: [] },
      { name: "Pastoralism", effect: "When 2 [Human] moved +2 Food", unlocks: [] },
      { name: "Animal Husbandry", effect: "Increase resource limit by 3", unlocks: [] },
    ],
  },
  {
    card: 95,
    techs: [
      { name: "Animal Milk", effect: "Ability: -1 Action +1 Food (limit 1)", unlocks: [] },
      { name: "Cattle", effect: "Herds +1 Food", unlocks: [] },
      {
        name: "Goat",
        effect: "Master: Food connected to settlement +1 Food",
        unlocks: ["settlement"],
      },
    ],
  },
  {
    card: 98,
    techs: [
      { name: "Leather Armor", effect: "Master: +1 Strength", unlocks: [] },
      {
        name: "Leather Clothes",
        effect: "One [Human] can move second time for -2 Action",
        unlocks: [],
      },
      { name: "Skin Bag", effect: "When [Human] moved from or to food +1 Food", unlocks: [] },
    ],
  },
  {
    card: 99,
    techs: [
      { name: "Hoe", effect: "Master: Skill +1 Skill", unlocks: [] },
      {
        name: "Sickle",
        effect: "Master: Food connected to settlement +1 Food",
        unlocks: ["settlement"],
      },
      { name: "Digging Stick", effect: "Skill connected to food +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 103,
    techs: [
      {
        name: "Cart",
        effect: "Master: choose one: Trade +1 Food or trade range +1",
        unlocks: ["trade"],
      },
      { name: "Sled", effect: "Increase resource limit by 3", unlocks: [] },
      {
        name: "Roller Logs",
        effect: "Choose one: Opportunity +1 Opportunity or Skill +1 Skill",
        unlocks: [],
      },
    ],
  },
  {
    card: 109,
    techs: [
      { name: "Monuments", effect: "Master: increase Influence count by 1", unlocks: [] },
      { name: "Altar", effect: "Master: Culture +1 Culture", unlocks: [] },
      { name: "Sacred Place", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 119,
    techs: [
      {
        name: "Local Pastures",
        effect: "Master: Food connected to settlement +1 Food",
        unlocks: ["settlement"],
      },
      { name: "Dog Herding", effect: "When 2 [Human] moved +1 Food", unlocks: [] },
      { name: "Herding", effect: "Ability: -1 Action +1 Food (limit 1)", unlocks: [] },
    ],
  },
  {
    card: 125,
    techs: [
      {
        name: "Palisade",
        effect: "Hexes connected to settlement +1 Strength",
        unlocks: ["settlement"],
      },
      {
        name: "Village",
        effect: "Increase Action count by 1 once you have village",
        unlocks: ["village"],
      },
      { name: "Hunting Camp", effect: "Master: Hunting +1 Food", unlocks: [] },
    ],
  },
  {
    card: 126,
    techs: [
      {
        name: "Stretcher",
        effect: "Master: choose one: Health +1 Health or trade range +1",
        unlocks: ["trade"],
      },
      {
        name: "Household",
        effect: "Master: choose one: Culture +1 Culture or Morale +1 Morale",
        unlocks: [],
      },
      { name: "Cooking Items", effect: "Master: Morale +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 133,
    techs: [
      {
        name: "Dentistry",
        effect: "Master: ability: -1 Action +1 Morale or +1 Health (limit 1)",
        unlocks: [],
      },
      { name: "Trauma Healing", effect: "Master: Health +1 Health", unlocks: [] },
      { name: "Trepanning", effect: "Master: Health +1 Health", unlocks: [] },
    ],
  },
  {
    card: 138,
    techs: [
      {
        name: "Fertilizer",
        effect: "Master: Food connected to settlement +1 Food",
        unlocks: ["settlement"],
      },
      {
        name: "Altering Land",
        effect: "Choose one: hex exhaustion costs 0 Opportunity or Opportunity +1",
        unlocks: ["hex exhaustion"],
      },
      { name: "Slash-and-Burn", effect: "Ability: -1 Action +1 Food (limit 2)", unlocks: [] },
    ],
  },
  {
    card: 148,
    techs: [
      { name: "Salting Leather", effect: "Ability: -1 Action +1 Food (limit 1)", unlocks: [] },
      { name: "Salting Food", effect: "Increase Food limit by 3", unlocks: [] },
      {
        name: "Salt Mine",
        effect: "Choose one: Skill +1 Skill or Opportunity +1 Opportunity",
        unlocks: [],
      },
    ],
  },
];
