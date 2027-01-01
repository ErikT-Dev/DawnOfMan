import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import { UPKEEP_LEVEL_BOUNDS } from "../shared/UPKEEP_LEVEL_BOUNDS";
import { upkeepPartsOf } from "./upkeepPartsOf";
import { upkeepPartsSumOf } from "./upkeepPartsSumOf";

export function upkeepLevelOf(
  tribe: Parameters<typeof upkeepPartsOf>[0],
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): number {
  const sum = upkeepPartsSumOf(upkeepPartsOf(tribe, effects));
  return Math.min(UPKEEP_LEVEL_BOUNDS.highest, Math.max(UPKEEP_LEVEL_BOUNDS.lowest, sum));
}
