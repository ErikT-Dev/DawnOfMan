import type { AgeCard } from "./AgeCard";

export const AGE_5_CARDS: ReadonlyArray<AgeCard> = [
  {
    card: 87,
    techs: [
      { name: "Masonry", effect: "Ability: -1 Action +1 Skill (limit 1)", unlocks: [] },
      { name: "Mortar", effect: "Skill +1 Skill", unlocks: [] },
      {
        name: "Bricks",
        effect: "Choose one: Opportunity +1 Opportunity or Skill +1 Skill",
        unlocks: [],
      },
    ],
  },
  {
    card: 89,
    techs: [
      {
        name: "Sulfur Pesticide",
        effect: "Choose one: hex recovery costs 0 Culture or Grains +1 Food",
        unlocks: ["hex recovery"],
      },
      { name: "Cat", effect: "Increase Food limit by 3", unlocks: [] },
      { name: "Pest Control", effect: "Master: lower upkeep level by 1", unlocks: [] },
    ],
  },
  {
    card: 91,
    techs: [
      { name: "Linen Cloth", effect: "Ability: -1 Skill +1 Morale (limit 1)", unlocks: [] },
      { name: "Linen Making", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Domestic Flax", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 93,
    techs: [
      { name: "Poultry", effect: "Ability: -1 Action +1 Food (limit 1)", unlocks: [] },
      { name: "Pig", effect: "Food connected to settlement +1 Food", unlocks: ["settlement"] },
      { name: "Animal Breeding", effect: "Pay: -1 Birth +1 Food per turn", unlocks: [] },
    ],
  },
  {
    card: 96,
    techs: [
      { name: "Beer", effect: "Master: Morale +1 Morale", unlocks: [] },
      { name: "Malting Grain", effect: "Opportunity +1 Opportunity", unlocks: [] },
      {
        name: "Domestic Barley",
        effect: "Master: choose one: Health +1 Health or Grains +1 Food",
        unlocks: [],
      },
    ],
  },
  {
    card: 100,
    techs: [
      { name: "Fertility Rites", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Animal Labor", effect: "Master: Skill +1 Skill", unlocks: [] },
      {
        name: "Plough",
        effect: "Choose one: Skill +1 Skill or ability -1 Action +1 Food (limit 1)",
        unlocks: [],
      },
    ],
  },
  {
    card: 102,
    techs: [
      { name: "Dry Walling", effect: "Ability: -1 Skill +1 Opportunity (limit 1)", unlocks: [] },
      { name: "Quarry", effect: "Increase resource limit by 3", unlocks: [] },
      { name: "Carving Tool", effect: "Master: Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 105,
    techs: [
      { name: "Chariot", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Spoke", effect: "Trade range +1", unlocks: ["trade"] },
      { name: "Potters Wheel", effect: "Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 106,
    techs: [
      { name: "Street Paving", effect: "Master: increase Influence count by 1", unlocks: [] },
      { name: "Shovel", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Roads", effect: "Moving to and from settlement is free", unlocks: ["settlement"] },
    ],
  },
  {
    card: 108,
    techs: [
      { name: "Pastry", effect: "Master: Morale +1 Morale", unlocks: [] },
      { name: "Bread", effect: "Master: Settlement +1 Food", unlocks: ["settlement"] },
      {
        name: "Flour",
        effect: "Choose one: Opportunity +1 Opportunity or increase Food limit by 3",
        unlocks: [],
      },
    ],
  },
  {
    card: 110,
    techs: [
      { name: "Property", effect: "Trade +1 Food", unlocks: ["trade"] },
      { name: "Caste System", effect: "When you receive a discovery card +1 Skill", unlocks: [] },
      { name: "Labor Division", effect: "Increase Action count by 1", unlocks: [] },
    ],
  },
  {
    card: 112,
    techs: [
      { name: "Arsenic Bronze", effect: "Opportunity +1 Opportunity", unlocks: [] },
      { name: "Metal Fusion", effect: "Ability: -1 Action +1 Opportunity (limit 1)", unlocks: [] },
      { name: "Smelting", effect: "Master: Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 114,
    techs: [
      {
        name: "Meteoric Iron",
        effect: "When you receive a discovery card +1 Opportunity",
        unlocks: [],
      },
      { name: "Smithy", effect: "Master: ability: -2 Influence +1 Skill (limit 1)", unlocks: [] },
      { name: "Forge", effect: "Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 115,
    techs: [
      { name: "Bronze Armor", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Bronze Weapons", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Bronze Jewelry", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 116,
    techs: [
      { name: "Bronze Tools", effect: "Master: Skill +1 Skill", unlocks: [] },
      {
        name: "Bronze",
        effect: "Choose one: Opportunity +1 Opportunity or Trade +1 Opportunity",
        unlocks: ["trade"],
      },
      { name: "Tin", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 118,
    techs: [
      {
        name: "Sailboat",
        effect: "Master: choose one: +1 Strength or increase Influence count by 1",
        unlocks: [],
      },
      { name: "Shipyard", effect: "Master: Skill +1 Skill", unlocks: [] },
      {
        name: "Sail",
        effect: "Choose one: Waterbody +1 Food or Trade +1 Food",
        unlocks: ["trade"],
      },
    ],
  },
  {
    card: 120,
    techs: [
      {
        name: "Irrigation",
        effect: "Master: Food connected to settlement +1 Food",
        unlocks: ["settlement"],
      },
      { name: "Watering", effect: "Ability: -1 Action +1 Food (limit 1)", unlocks: [] },
      { name: "Water Well", effect: "Master: Health +1 Health", unlocks: [] },
    ],
  },
  {
    card: 122,
    techs: [
      { name: "Market", effect: "Trade +1 Morale", unlocks: ["trade"] },
      { name: "Grain Receipt", effect: "Master: increase Influence count by 1", unlocks: [] },
      { name: "Granary", effect: "Increase Food limit by 3", unlocks: [] },
    ],
  },
  {
    card: 127,
    techs: [
      { name: "Treasury", effect: "Master: Settlement +1 Culture", unlocks: ["settlement"] },
      { name: "Economic Power", effect: "Master: increase Influence count by 1", unlocks: [] },
      { name: "Metal Coins", effect: "Trade +1 Opportunity", unlocks: ["trade"] },
    ],
  },
  {
    card: 132,
    techs: [
      { name: "Strategic Point", effect: "Master: increase Influence count by 1", unlocks: [] },
      {
        name: "Stone Wall",
        effect: "Master: hexes connected to settlement +1 Strength",
        unlocks: ["settlement"],
      },
      {
        name: "Watch Tower",
        effect: "While escaping you can move extra hex and +1 Opportunity",
        unlocks: [],
      },
    ],
  },
  {
    card: 137,
    techs: [
      { name: "Bronze Sculpture", effect: "Master: Culture +1 Culture", unlocks: [] },
      {
        name: "Metal Casting",
        effect: "Master: choose one: Skill +1 Skill or Opportunity +1 Opportunity",
        unlocks: [],
      },
      { name: "Hammer", effect: "Master: Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 142,
    techs: [
      { name: "Stoneware", effect: "Ability: -1 Action +1 Skill (limit 1)", unlocks: [] },
      {
        name: "Kiln",
        effect: "Master: choose one: Skill +1 Skill or Opportunity +1 Opportunity",
        unlocks: [],
      },
      { name: "Pit-Kiln", effect: "Increase resource limit by 3", unlocks: [] },
    ],
  },
];
