import type { GameIntent } from "../shared/GameIntent";
import { RESOURCES } from "../shared/RESOURCES";
import { TRADITION_COST } from "../shared/TRADITION_COST";
import { TRADITION_TIMES } from "../shared/TRADITION_TIMES";
import type { TribeView } from "../shared/TribeView";
import { canPayKeepingHealth } from "./canPayKeepingHealth";

const UPKEEP_FREE_BELOW = 2;

export function moreResourcesIntent(tribe: TribeView): GameIntent | undefined {
  const held = RESOURCES.reduce((total, resource) => total + tribe.resources[resource], 0);
  const isAdoptable =
    held >= tribe.resourceLimit &&
    tribe.traditions["More resources"] < TRADITION_TIMES["More resources"] &&
    tribe.upkeepLevel + 1 < UPKEEP_FREE_BELOW &&
    canPayKeepingHealth(tribe, [TRADITION_COST]);
  return isAdoptable ? { type: "adopt_tradition", tradition: "More resources" } : undefined;
}
