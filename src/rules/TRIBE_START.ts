import { fullResourcePool } from "./fullResourcePool";
import type { Tribe } from "./Tribe";

export const TRIBE_START: Omit<Tribe, "seat" | "units" | "actionCount" | "action"> = {
  food: 3,
  foodLimit: 6,
  health: 8,
  healthLimit: 8,
  resources: fullResourcePool({ Production: 1 }),
  resourceLimit: 6,
  influenceCount: 1,
  influence: 1,
  unspentInfluence: 0,
  strength: 0,
  strengthInEffect: 0,
  upgrades: { Influence: 0, Strength: 0, Action: 0 },
  boxTenUses: 0,
  experience: 0,
  markedBoxes: [],
  craft: 0,
  exhaustionCounters: 3,
  victoryPoints: 0,
  age: 0,
  homeTerrain: null,
  cards: [],
  complete: [],
  unlocked: [],
  tradedWith: [],
};
