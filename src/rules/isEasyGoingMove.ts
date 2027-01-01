import type { FreeMove } from "../shared/FreeMove";
import type { GameState } from "./GameState";
import { isEventSpotHex } from "./isEventSpotHex";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

export function isEasyGoingMove(
  state: GameState,
  tribe: Tribe,
  unit: Unit,
  move: FreeMove,
): boolean {
  return (
    unit.kind === "Human" &&
    !tribe.isEasyGoingMoveUsed &&
    state.hexes.some(
      (hex) =>
        (hex.at === move.from || hex.at === move.to) &&
        isEventSpotHex(state.events, "Easy going", hex),
    )
  );
}
