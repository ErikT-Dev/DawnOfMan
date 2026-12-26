import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { isFaceDownAt } from "./isFaceDownAt";

export function findUncoverRejection(
  state: GameState,
  unit: HexKey,
  at: HexKey,
): ReasonCode | undefined {
  if (hexDistance(unit, at) !== 1) {
    return "not_neighbouring";
  }
  return isFaceDownAt(state, at) ? undefined : "not_face_down";
}
