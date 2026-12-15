import type { Tribe } from "./Tribe";
import { techBonusOf } from "./techBonusOf";
import { UPKEEP_LEVEL_BOUNDS } from "./UPKEEP_LEVEL_BOUNDS";

const UNITS_WITHOUT_UPKEEP = 2;
const UPKEEP_PER_UNIT = 2;
const UPKEEP_PER_WARRIOR = 1;
const UPKEEP_FOR_LEADER = 3;
const STRENGTH_PER_UPKEEP = 4;

export function upkeepLevelOf(tribe: Pick<Tribe, "units" | "strength" | "boxTenUses" | "age" | "cards" | "complete">): number {
  const warriors = tribe.units.filter((unit) => unit.kind === "Warrior").length;
  const hasLeader = tribe.units.some((unit) => unit.kind === "Leader");
  const level =
    Math.max(0, tribe.units.length - UNITS_WITHOUT_UPKEEP) * UPKEEP_PER_UNIT +
    warriors * UPKEEP_PER_WARRIOR +
    (hasLeader ? UPKEEP_FOR_LEADER : 0) +
    Math.floor(tribe.strength / STRENGTH_PER_UPKEEP) -
    tribe.boxTenUses -
    tribe.age -
    techBonusOf(tribe, "lower_upkeep_level");
  return Math.min(UPKEEP_LEVEL_BOUNDS.highest, Math.max(UPKEEP_LEVEL_BOUNDS.lowest, level));
}
