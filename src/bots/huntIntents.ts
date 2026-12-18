import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { isInhospitableHex } from "./isInhospitableHex";
import { isReadyToAct } from "./isReadyToAct";

export function huntIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.action < 1 || tribe.food >= tribe.foodLimit) {
    return [];
  }
  return tribe.units
    .filter(
      (unit) =>
        isReadyToAct(unit) &&
        faceUpHexAt(view, unit.at)?.forage === "Food" &&
        !isInhospitableHex(view, unit.at),
    )
    .map((unit): GameIntent => ({ type: "hunt", at: unit.at }));
}
