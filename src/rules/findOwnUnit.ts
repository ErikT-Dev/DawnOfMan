import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { Seat } from "../shared/Seat";
import type { ActingUnit } from "./ActingUnit";
import type { GameState } from "./GameState";

export function findOwnUnit(
  state: GameState,
  seat: Seat,
  at: HexKey,
): Result<ActingUnit, ReasonCode> {
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  const unit = tribe?.units.find((candidate) => candidate.at === at);
  if (tribe === undefined || unit === undefined) {
    return { ok: false, error: "no_such_unit" };
  }
  if (unit.isNew) {
    return { ok: false, error: "unit_just_created" };
  }
  return { ok: true, value: { tribe, unit } };
}
