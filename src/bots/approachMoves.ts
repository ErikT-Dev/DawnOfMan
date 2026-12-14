import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { enemyUnitsOf } from "./enemyUnitsOf";
import { freeNeighbours } from "./freeNeighbours";
import { movableUnits } from "./movableUnits";
import { stepsBetween } from "./stepsBetween";

function stepsToNearest(at: HexKey, targets: ReadonlyArray<HexKey>): number {
  return Math.min(...targets.map((target) => stepsBetween(at, target)));
}

export function approachMoves(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  const targets = enemyUnitsOf(view, tribe).map((unit) => unit.at);
  if (targets.length === 0) {
    return [];
  }
  return movableUnits(tribe).flatMap((unit) => {
    const now = stepsToNearest(unit.at, targets);
    return freeNeighbours(view, tribe, unit.at)
      .filter((to) => stepsToNearest(to, targets) < now)
      .map((to): GameIntent => ({ type: "move", from: unit.at, to }));
  });
}
