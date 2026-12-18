import type { Tribe } from "./Tribe";
import { UPKEEP_PER_DOMESTICATION } from "./UPKEEP_PER_DOMESTICATION";
import { techBonusOf } from "./techBonusOf";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";
import { UPKEEP_LEVEL_BOUNDS } from "./UPKEEP_LEVEL_BOUNDS";

const UNITS_WITHOUT_UPKEEP = 2;
const UPKEEP_PER_UNIT = 2;
const UPKEEP_PER_WARRIOR = 1;
const UPKEEP_FOR_LEADER = 3;
const STRENGTH_PER_UPKEEP = 4;
const UPKEEP_FOR_FIRST_SETTLEMENT = 3;
const UPKEEP_PER_FURTHER_SETTLEMENT = 1;
const UPKEEP_FOR_LEVEL = { settlement: 0, village: 3, city: 5 } as const;

function settlementUpkeepOf(tribe: Pick<Tribe, "settlements">): number {
  const further = Math.max(0, tribe.settlements.length - 1);
  return (
    (tribe.settlements.length > 0 ? UPKEEP_FOR_FIRST_SETTLEMENT : 0) +
    further * UPKEEP_PER_FURTHER_SETTLEMENT +
    tribe.settlements.reduce((sum, settlement) => sum + UPKEEP_FOR_LEVEL[settlement.level], 0)
  );
}

function traditionUpkeepOf(tribe: Pick<Tribe, "traditions">): number {
  const adoptions = Object.values(tribe.traditions).reduce((sum, times) => sum + times, 0);
  return (
    adoptions * TRADITION_EFFECTS.upkeepPerAdoption +
    tribe.traditions["Trade range"] * TRADITION_EFFECTS.tradeRangeUpkeep
  );
}

export function upkeepLevelOf(
  tribe: Pick<
    Tribe,
    "units" | "strength" | "boxTenUses" | "age" | "cards" | "complete" | "settlements" | "domesticated" | "traditions" | "spiritGuidance"
  >,
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): number {
  const warriors = tribe.units.filter((unit) => unit.kind === "Warrior").length;
  const hasLeader = tribe.units.some((unit) => unit.kind === "Leader");
  const level =
    Math.max(0, tribe.units.length - UNITS_WITHOUT_UPKEEP) * UPKEEP_PER_UNIT +
    warriors * UPKEEP_PER_WARRIOR +
    (hasLeader ? UPKEEP_FOR_LEADER : 0) +
    settlementUpkeepOf(tribe) +
    traditionUpkeepOf(tribe) +
    Math.floor(tribe.strength / STRENGTH_PER_UPKEEP) -
    tribe.boxTenUses -
    tribe.age -
    tribe.domesticated.length * UPKEEP_PER_DOMESTICATION -
    tribe.spiritGuidance.length * TRADITION_EFFECTS.upkeepPerSpiritGuidance -
    techBonusOf(tribe, "lower_upkeep_level", effects);
  return Math.min(UPKEEP_LEVEL_BOUNDS.highest, Math.max(UPKEEP_LEVEL_BOUNDS.lowest, level));
}
