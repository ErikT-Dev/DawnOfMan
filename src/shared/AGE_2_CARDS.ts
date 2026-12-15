import type { AgeCard } from "./AgeCard";

export const AGE_2_CARDS: ReadonlyArray<AgeCard> = [
  {
    card: 12,
    techs: [
      { name: "Prey Respect", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Persistence Hunt", effect: "Master: when hunted +1 Opportunity", unlocks: [] },
      { name: "Hunting", effect: "Hunting +1 Food", unlocks: [] },
    ],
  },
  {
    card: 13,
    techs: [
      { name: "Wood Hut", effect: "Master: Settlement +1 Food", unlocks: ["settlement"] },
      { name: "Building", effect: "Every build +1 Action +1 Skill", unlocks: [] },
      {
        name: "Permanent Home",
        effect: "Ability: turn settlement hex into Birth this turn",
        unlocks: ["settlement"],
      },
    ],
  },
  {
    card: 27,
    techs: [
      { name: "Solar Calendar", effect: "Master: increase Influence count by 1", unlocks: [] },
      { name: "Lunar Calendar", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Astrology", effect: "Experimenting +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 29,
    techs: [
      {
        name: "Medicine Man",
        effect: "When [Leader] was connected to your unit +1 Health",
        unlocks: ["Leader"],
      },
      {
        name: "Shamanism",
        effect: "Master: choose one: Culture +1 Culture or Morale +1 Morale",
        unlocks: [],
      },
      {
        name: "Psychedelics",
        effect: "Master: choose one: Culture +1 Culture or Health +1 Health",
        unlocks: [],
      },
    ],
  },
  {
    card: 30,
    techs: [
      {
        name: "Passage Rites",
        effect: "Earn 1 extra experience when connected to your home terrain",
        unlocks: [],
      },
      {
        name: "Culture Identity",
        effect: "Pay: -4 Culture, increase Influence count by 1",
        unlocks: [],
      },
      { name: "Rituals", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 31,
    techs: [
      {
        name: "Stone Circle",
        effect: "Master: Culture +1 Culture (can be mastered twice)",
        unlocks: [],
      },
      { name: "Tomb", effect: "Master: Morale +1 Morale", unlocks: [] },
      {
        name: "Burial Rites",
        effect: "Morale connected to your home terrain +1 Morale",
        unlocks: [],
      },
    ],
  },
  {
    card: 34,
    techs: [
      { name: "War Paintings", effect: "Attack +1 Morale", unlocks: [] },
      { name: "Cave Paintings", effect: "Culture connected to Mountain +1 Culture", unlocks: [] },
      { name: "Paint", effect: "Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 35,
    techs: [
      { name: "Stonehead", effect: "Master: +1 Strength", unlocks: [] },
      { name: "Hafting", effect: "Skill +1 Skill", unlocks: [] },
      { name: "Fiber", effect: "Master: Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 39,
    techs: [
      { name: "Body Modification", effect: "Ability: -1 Action +2 Food (limit 1)", unlocks: [] },
      { name: "Talisman", effect: "Morale +1 Morale", unlocks: [] },
      { name: "Jewelry", effect: "Ability: -1 Skill +1 Culture (limit 1)", unlocks: [] },
    ],
  },
  {
    card: 41,
    techs: [
      { name: "Weaving", effect: "Ability: -1 Morale +1 Skill (limit 1)", unlocks: [] },
      { name: "Comb", effect: "Master: Skill +1 Skill", unlocks: [] },
      { name: "Spinning Fiber", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 49,
    techs: [
      { name: "Clothing", effect: "Master: Morale +1 Morale", unlocks: [] },
      { name: "Wearing Furs", effect: "Master: increase Action count by 1", unlocks: [] },
      { name: "Skinning", effect: "When hunted +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 50,
    techs: [
      { name: "Sling", effect: "Master: +1 Strength", unlocks: [] },
      {
        name: "Stone Knife",
        effect: "Master: choose one: +1 Strength or Skill +1 Skill",
        unlocks: [],
      },
      { name: "Stone Blade", effect: "Skill +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 52,
    techs: [
      { name: "Colour in Rites", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Ochre", effect: "Trade +1 Culture", unlocks: ["trade"] },
      { name: "Hematite Mine", effect: "Skill connected to Mountain +1 Skill", unlocks: [] },
    ],
  },
  {
    card: 57,
    techs: [
      { name: "Tannery", effect: "Master: Production +1 Skill (+1 Food)", unlocks: [] },
      { name: "Oak Bark Tanning", effect: "Master: Skill +1 Skill", unlocks: [] },
      { name: "Drying Leather", effect: "Opportunity +1 Opportunity", unlocks: [] },
    ],
  },
  {
    card: 59,
    techs: [
      {
        name: "Trance",
        effect: "When [Leader] was connected to your unit +1 Health",
        unlocks: ["Leader"],
      },
      { name: "Dance Rituals", effect: "Culture +1 Culture", unlocks: [] },
      { name: "Dance", effect: "Morale +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 62,
    techs: [
      { name: "Smoking Leather", effect: "Ability: -1 Action +1 Skill (limit 1)", unlocks: [] },
      { name: "Greasing Leather", effect: "Master: Skill +1 Skill", unlocks: [] },
      {
        name: "Scraping Skins",
        effect: "Master: choose one: Skill +1 Skill or Opportunity +1 Opportunity",
        unlocks: [],
      },
    ],
  },
  {
    card: 66,
    techs: [
      { name: "Hiding Scent", effect: "Hunting connected to Waterbody +1 Food", unlocks: [] },
      { name: "Washing", effect: "Morale +1 Morale", unlocks: [] },
      { name: "Swimming", effect: "Morale connected to Waterbody +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 70,
    techs: [
      { name: "Child Toys", effect: "Birth +1 Food", unlocks: [] },
      {
        name: "Totem",
        effect: "Master: choose one: Culture +1 Culture or Morale +1 Morale",
        unlocks: [],
      },
      { name: "Statuette", effect: "Culture +1 Culture", unlocks: [] },
    ],
  },
  {
    card: 75,
    techs: [
      { name: "Blessing Rituals", effect: "Ability: -1 Culture +1 Food (limit 2)", unlocks: [] },
      { name: "Animal Sacrifice", effect: "Master: Culture +1 Culture", unlocks: [] },
      { name: "Idea of Deity", effect: "Morale +1 Morale", unlocks: [] },
    ],
  },
  {
    card: 76,
    techs: [
      {
        name: "Stone Pickaxe",
        effect: "Master: Skill connected to Mountain +1 Skill",
        unlocks: [],
      },
      { name: "Antler Pickaxe", effect: "Skill +1 Skill", unlocks: [] },
      {
        name: "Crushing Tool",
        effect: "Choose one: Opportunity +1 Opportunity or Skill +1 Skill",
        unlocks: [],
      },
    ],
  },
  {
    card: 107,
    techs: [
      { name: "Smoke Signals", effect: "When attacked +1 Food +1 Skill", unlocks: [] },
      { name: "Pipe", effect: "Morale +1 Morale", unlocks: [] },
      { name: "Smoking Food", effect: "Increase Food limit by 3", unlocks: [] },
    ],
  },
  {
    card: 149,
    techs: [
      { name: "Torch", effect: "Master: increase Action count by 1", unlocks: [] },
      { name: "Bow Drill", effect: "Master: Skill +1 Skill", unlocks: [] },
      { name: "Bonfire", effect: "Experimenting +1 Food", unlocks: [] },
    ],
  },
];
