import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import { HEALTH_AFTER_UNIT_LOSS } from "./HEALTH_AFTER_UNIT_LOSS";

export function applyHealthAtZero(state: GameState, seat: Seat): GameState {
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    throw new Error(`seat ${String(seat)} has no tribe`);
  }
  if (tribe.health > 0) {
    return state;
  }
  const tribes = state.tribes.map((candidate) =>
    candidate === tribe ? { ...candidate, health: HEALTH_AFTER_UNIT_LOSS } : candidate,
  );
  const hasUnitToLose = tribe.units.length > 1;
  return {
    ...state,
    tribes,
    waitingChoice: hasUnitToLose ? { kind: "lose_unit", by: seat } : state.waitingChoice,
  };
}
