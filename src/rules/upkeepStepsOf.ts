import type { EndOfTurnStep } from "./EndOfTurnStep";
import type { Tribe } from "./Tribe";
import { UPKEEP_COSTS } from "../shared/UPKEEP_COSTS";
import { upkeepLevelOf } from "./upkeepLevelOf";

export function upkeepStepsOf(tribe: Tribe): ReadonlyArray<EndOfTurnStep> {
  const level = upkeepLevelOf(tribe);
  const payments = UPKEEP_COSTS.filter((cost) => cost.level <= level).map(
    (cost) => `upkeep_${cost.pays}` as const,
  );
  return [...payments, "untap_units"];
}
