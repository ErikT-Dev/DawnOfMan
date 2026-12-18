import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { hasFoodNear } from "./hasFoodNear";
import { scoutsForFood } from "./scoutsForFood";

const EXPLORING_ROUNDS = 8;

export function exploreForFood(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (view.round > EXPLORING_ROUNDS) {
    return [];
  }
  const isFoodMissing = tribe.units.some(
    (unit) => unit.kind !== "Warrior" && !hasFoodNear(view, tribe, unit.at),
  );
  return isFoodMissing ? scoutsForFood(view, tribe) : [];
}
