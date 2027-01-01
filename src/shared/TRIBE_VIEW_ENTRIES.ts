import * as v from "valibot";
import { ABILITY_VIEW_SCHEMA } from "./ABILITY_VIEW_SCHEMA";
import { DOMESTICATIONS } from "./DOMESTICATIONS";
import { EXPERIENCE_BOXES } from "./EXPERIENCE_BOXES";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { LAND_TYPES } from "./LAND_TYPES";
import { LOCKED_PARTS } from "./LOCKED_PARTS";
import { MASTER_TARGET_SCHEMA } from "./MASTER_TARGET_SCHEMA";
import { RESOURCES } from "./RESOURCES";
import { SEATS } from "./SEATS";
import { SETTLEMENT_LEVELS } from "./SETTLEMENT_LEVELS";
import { TRADITIONS_SCHEMA } from "./TRADITIONS_SCHEMA";
import { SPIRIT_GUIDANCES } from "./SPIRIT_GUIDANCES";
import { UNIT_KINDS } from "./UNIT_KINDS";
import { UPKEEP_PART_NAMES } from "./UPKEEP_PART_NAMES";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));
const LEVEL_SCHEMA = v.pipe(v.number(), v.integer());
const UPKEEP_COST_SCHEMA = v.object({
  Food: COUNT_SCHEMA,
  Culture: COUNT_SCHEMA,
  Opportunity: COUNT_SCHEMA,
});
const HELD_CARD_SCHEMA = v.object({
  card: COUNT_SCHEMA,
  discovered: v.array(v.string()),
  mastered: v.array(v.string()),
  chosen: v.record(v.string(), v.string()),
});

export const TRIBE_VIEW_ENTRIES = {
  seat: v.picklist(SEATS),
  units: v.array(
    v.object({
      kind: v.picklist(UNIT_KINDS),
      at: HEX_KEY_SCHEMA,
      movesUsed: COUNT_SCHEMA,
      isTapped: v.boolean(),
      isNew: v.boolean(),
    }),
  ),
  food: COUNT_SCHEMA,
  foodLimit: COUNT_SCHEMA,
  health: COUNT_SCHEMA,
  healthLimit: COUNT_SCHEMA,
  resources: v.object({
    Opportunity: COUNT_SCHEMA,
    Skill: COUNT_SCHEMA,
    Culture: COUNT_SCHEMA,
    Morale: COUNT_SCHEMA,
    Production: COUNT_SCHEMA,
    Idea: COUNT_SCHEMA,
    Birth: COUNT_SCHEMA,
  }),
  resourceLimit: COUNT_SCHEMA,
  actionCount: COUNT_SCHEMA,
  action: COUNT_SCHEMA,
  influenceCount: COUNT_SCHEMA,
  influence: COUNT_SCHEMA,
  unspentInfluence: COUNT_SCHEMA,
  strength: COUNT_SCHEMA,
  strengthInEffect: COUNT_SCHEMA,
  upgrades: v.object({ Influence: COUNT_SCHEMA, Strength: COUNT_SCHEMA, Action: COUNT_SCHEMA }),
  upkeepLevel: LEVEL_SCHEMA,
  upkeepCost: UPKEEP_COST_SCHEMA,
  upkeep: v.object({
    parts: v.array(
      v.object({ part: v.picklist(UPKEEP_PART_NAMES), has: COUNT_SCHEMA, adds: LEVEL_SCHEMA }),
    ),
    partsAddUpTo: LEVEL_SCHEMA,
    foodForUnits: COUNT_SCHEMA,
    total: UPKEEP_COST_SCHEMA,
  }),
  endOfTurnLoss: v.nullable(
    v.object({ food: COUNT_SCHEMA, health: COUNT_SCHEMA, willLoseUnit: v.boolean() }),
  ),
  experience: COUNT_SCHEMA,
  markedBoxes: v.array(v.picklist(EXPERIENCE_BOXES)),
  craft: COUNT_SCHEMA,
  exhaustionCounters: COUNT_SCHEMA,
  victoryPoints: COUNT_SCHEMA,
  endPoints: COUNT_SCHEMA,
  age: COUNT_SCHEMA,
  homeTerrain: v.nullable(v.picklist(LAND_TYPES)),
  settlements: v.array(v.object({ level: v.picklist(SETTLEMENT_LEVELS), at: HEX_KEY_SCHEMA })),
  lostSettlements: v.array(v.picklist(SETTLEMENT_LEVELS)),
  domesticated: v.array(v.object({ kind: v.picklist(DOMESTICATIONS), at: HEX_KEY_SCHEMA })),
  traditions: TRADITIONS_SCHEMA,
  spiritGuidance: v.array(v.picklist(SPIRIT_GUIDANCES)),
  cards: v.array(HELD_CARD_SCHEMA),
  complete: v.array(HELD_CARD_SCHEMA),
  masteredAges: v.array(COUNT_SCHEMA),
  holdingPlaces: COUNT_SCHEMA,
  unlocked: v.array(v.picklist(LOCKED_PARTS)),
  tradedWith: v.array(v.picklist(SEATS)),
  abilitiesUsed: v.array(v.string()),
  isEasyGoingMoveUsed: v.boolean(),
  settlementBirthHex: v.nullable(HEX_KEY_SCHEMA),
  purchases: v.array(v.string()),
  abilities: v.array(ABILITY_VIEW_SCHEMA),
  tradeResources: v.array(v.picklist(RESOURCES)),
  masterTargets: v.array(MASTER_TARGET_SCHEMA),
  timeBankMs: v.pipe(v.number(), v.minValue(0)),
  isAway: v.boolean(),
  hasLeft: v.boolean(),
};
