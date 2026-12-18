import type { ReasonCode } from "../shared/ReasonCode";
import { findLandEntryRejection } from "./findLandEntryRejection";
import { findOtherSettlementOwner } from "./findOtherSettlementOwner";
import type { GameState } from "./GameState";
import type { UnitEntry } from "./UnitEntry";

export function findEntryRejection(state: GameState, entry: UnitEntry): ReasonCode | undefined {
  const landRejection = findLandEntryRejection(state, entry);
  if (landRejection !== undefined) {
    return landRejection;
  }
  const isOccupied = state.tribes.some((tribe) => tribe.units.some((unit) => unit.at === entry.to));
  if (isOccupied) {
    return "hex_occupied";
  }
  return findOtherSettlementOwner(state, entry.tribe.seat, entry.to) === undefined ? undefined : "cannot_enter";
}
