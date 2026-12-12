import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { GameState } from "./GameState";
import { LANDS_NO_UNIT_ENTERS } from "./LANDS_NO_UNIT_ENTERS";

export function findEntryRejection(state: GameState, to: HexKey): ReasonCode | undefined {
  const target = state.hexes.find((hex) => hex.at === to);
  if (target === undefined) {
    return "cannot_enter";
  }
  if (!target.isFaceUp) {
    return "hex_face_down";
  }
  if (LANDS_NO_UNIT_ENTERS.includes(target.land)) {
    return "cannot_enter";
  }
  const isOccupied = state.tribes.some((tribe) => tribe.units.some((unit) => unit.at === to));
  return isOccupied ? "hex_occupied" : undefined;
}
