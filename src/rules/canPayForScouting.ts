import { SCOUT_COST } from "./SCOUT_COST";
import type { Tribe } from "./Tribe";

export function canPayForScouting(tribe: Tribe): boolean {
  return (
    tribe.food >= SCOUT_COST.food &&
    tribe.action >= SCOUT_COST.action &&
    tribe.influence >= SCOUT_COST.influence
  );
}
