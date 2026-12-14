import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

export function changeTribe(
  state: GameState,
  seat: Seat,
  change: (tribe: Tribe) => Result<Tribe, ReasonCode>,
): Result<GameState, ReasonCode> {
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    throw new Error(`seat ${String(seat)} has no tribe`);
  }
  const changed = change(tribe);
  if (!changed.ok) {
    return changed;
  }
  const tribes = state.tribes.map((candidate) => (candidate === tribe ? changed.value : candidate));
  return { ok: true, value: { ...state, tribes } };
}
