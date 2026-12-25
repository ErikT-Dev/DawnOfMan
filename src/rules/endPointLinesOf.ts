import type { EndPoints } from "../shared/EndPoints";
import { hasBothDomestications } from "./hasBothDomestications";
import type { ScoredTribe } from "./ScoredTribe";
import { settlementCountsOf } from "./settlementCountsOf";

const EXTRA_POINTS_PER_VILLAGE = 2;
const EXTRA_POINTS_PER_CITY = 3;
const UPGRADES_FOR_A_POINT = 4;
const INFLUENCE_COUNT_PER_POINT = 3;
const STRENGTH_PER_POINT = 4;

export function endPointLinesOf(tribe: ScoredTribe): EndPoints {
  const { village, city } = settlementCountsOf(tribe);
  const upgradeCount = tribe.upgrades.Influence + tribe.upgrades.Strength + tribe.upgrades.Action;
  return {
    leader: Number(tribe.units.some((unit) => unit.kind === "Leader")),
    settlements: tribe.settlements.length,
    villages: village * EXTRA_POINTS_PER_VILLAGE,
    cities: city * EXTRA_POINTS_PER_CITY,
    domestications: Number(hasBothDomestications(tribe)),
    upgrades: Number(upgradeCount >= UPGRADES_FOR_A_POINT),
    influence: Math.floor(tribe.influenceCount / INFLUENCE_COUNT_PER_POINT),
    strength: Math.floor(tribe.strength / STRENGTH_PER_POINT),
  };
}
