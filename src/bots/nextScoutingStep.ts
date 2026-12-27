import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { ScoutingView } from "../shared/ScoutingView";
import { givesFoodWhenForaged } from "./givesFoodWhenForaged";
import { pickOne } from "./pickOne";

function hexesWorthEntering(
  view: PlayerView,
  { unit, canEnter }: ScoutingView,
): ReadonlyArray<HexKey> {
  if (givesFoodWhenForaged(view, unit)) {
    return [];
  }
  const withFood = canEnter.filter((at) => givesFoodWhenForaged(view, at));
  return withFood.length > 0 ? withFood : canEnter;
}

export function nextScoutingStep(view: PlayerView, random: () => number): GameIntent | undefined {
  const { scouting } = view.own;
  if (scouting === null) {
    return undefined;
  }
  const at = pickOne(scouting.canUncover, random);
  if (at !== undefined) {
    return { type: "uncover", at };
  }
  const moveTo = pickOne(hexesWorthEntering(view, scouting), random);
  return moveTo === undefined ? { type: "finish_scouting" } : { type: "finish_scouting", moveTo };
}
