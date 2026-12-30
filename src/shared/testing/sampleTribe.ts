import { FOOD_PER_UNIT } from "../FOOD_PER_UNIT";
import type { HexKey } from "../HexKey";
import type { Seat } from "../Seat";
import type { ResourcePool } from "../ResourcePool";
import type { TraditionCounts } from "../TraditionCounts";
import type { TribeView } from "../TribeView";
import type { UnitView } from "../UnitView";
import type { UpkeepSum } from "../UpkeepSum";

const NO_TRADITIONS: TraditionCounts = {
  "Choose home terrain": 0,
  "Better storage": 0,
  "More resources": 0,
  "Healthier life": 0,
  "Trade range": 0,
  "Free exhaustion": 0,
  "Free recovery": 0,
};

const SAMPLE_RESOURCES: ResourcePool = {
  Opportunity: 1,
  Skill: 0,
  Culture: 2,
  Morale: 0,
  Production: 1,
  Idea: 0,
  Birth: 0,
};

function sampleUnitAt(at: HexKey): UnitView {
  return { kind: "Human", at, movesUsed: 0, isTapped: false, isNew: false };
}

function sampleUpkeepOf(units: number): UpkeepSum {
  const foodForUnits = units * FOOD_PER_UNIT;
  return {
    parts: [],
    partsAddUpTo: 0,
    foodForUnits,
    total: { Food: foodForUnits, Culture: 0, Opportunity: 0 },
  };
}

export function sampleTribe(
  seat: Seat,
  unitPlaces: ReadonlyArray<HexKey>,
  overrides: Partial<TribeView> = {},
): TribeView {
  return {
    seat,
    units: unitPlaces.map(sampleUnitAt),
    actionCount: 2,
    action: 2,
    influenceCount: 1,
    influence: 1,
    unspentInfluence: 0,
    resources: SAMPLE_RESOURCES,
    resourceLimit: 6,
    food: 4,
    foodLimit: 6,
    health: 7,
    healthLimit: 8,
    markedBoxes: [],
    cards: [],
    complete: [],
    masteredAges: [],
    holdingPlaces: 3,
    unlocked: [],
    experience: 1,
    craft: 2,
    strength: 0,
    strengthInEffect: 0,
    upgrades: { Influence: 0, Strength: 0, Action: 0 },
    upkeepLevel: 0,
    upkeepCost: { Food: 0, Culture: 0, Opportunity: 0 },
    upkeep: sampleUpkeepOf(unitPlaces.length),
    endOfTurnLoss: { food: 0, health: 0, willLoseUnit: false },
    victoryPoints: 0,
    endPoints: 0,
    age: 0,
    exhaustionCounters: 3,
    homeTerrain: null,
    settlements: [],
    lostSettlements: [],
    domesticated: [],
    traditions: NO_TRADITIONS,
    spiritGuidance: [],
    tradedWith: [],
    abilitiesUsed: [],
    isEasyGoingMoveUsed: false,
    settlementBirthHex: null,
    purchases: [],
    abilities: [],
    tradeResources: [],
    masterTargets: [],
    timeBankMs: 900_000,
    isAway: false,
    hasLeft: false,
    ...overrides,
  };
}
