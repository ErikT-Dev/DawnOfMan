import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { Seat } from "../shared/Seat";
import type { ActingUnit } from "./ActingUnit";
import { findOwnUnit } from "./findOwnUnit";
import type { GameState } from "./GameState";

export function findActingUnit(
  state: GameState,
  seat: Seat,
  at: HexKey,
): Result<ActingUnit, ReasonCode> {
  const own = findOwnUnit(state, seat, at);
  if (own.ok && own.value.unit.isTapped) {
    return { ok: false, error: "unit_tapped" };
  }
  return own;
}
