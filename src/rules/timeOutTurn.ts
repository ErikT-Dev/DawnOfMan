import { endTurn } from "./endTurn";
import { endTurnClock } from "./endTurnClock";
import type { GameState } from "./GameState";
import type { TimeOutAction } from "./TimeOutAction";
import { turnDeadlineOf } from "./turnDeadlineOf";
import { withClocksSettled } from "./withClocksSettled";

function withoutLostGain(state: GameState): GameState {
  const choice = state.waitingChoice;
  if (choice === null) {
    return state;
  }
  if (choice.kind !== "make_room") {
    throw new Error(`a turn cannot time out while a ${choice.kind} choice waits`);
  }
  return { ...state, waitingChoice: null };
}

export function timeOutTurn(state: GameState, action: TimeOutAction): GameState {
  const deadline = turnDeadlineOf(state);
  if (deadline === null || action.by !== state.turn || action.receivedAt < deadline) {
    throw new Error(`seat ${String(action.by)} has no turn that timed out`);
  }
  const ended = endTurn(
    endTurnClock({ ...withoutLostGain(state), scouting: null }, deadline),
  );
  const timedOut = { ...ended, timedOutSeats: [...ended.timedOutSeats, action.by] };
  return withClocksSettled(state, timedOut, deadline);
}
