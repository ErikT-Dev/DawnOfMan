import { endPointLinesOf } from "./endPointLinesOf";
import type { ScoredTribe } from "./ScoredTribe";

export function endPointsOf(tribe: ScoredTribe): number {
  return Object.values(endPointLinesOf(tribe)).reduce((sum, points) => sum + points, 0);
}
