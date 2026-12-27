import type { ReasonCode } from "../shared/ReasonCode";
import { closedTileReasonOf } from "./closedTileReasonOf";
import type { GameState } from "./GameState";
import type { UnitEntry } from "./UnitEntry";

export function findLandEntryRejection(state: GameState, entry: UnitEntry): ReasonCode | undefined {
  const target = state.hexes.find((hex) => hex.at === entry.to);
  if (target === undefined) {
    return "cannot_enter";
  }
  if (!target.isFaceUp) {
    return "hex_face_down";
  }
  return closedTileReasonOf(state, entry, target) === null ? undefined : "cannot_enter";
}
