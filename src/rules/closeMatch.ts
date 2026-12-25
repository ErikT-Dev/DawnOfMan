import { choiceTimeUsedMsAt } from "./choiceTimeUsedMsAt";
import { checkTimeOutsMade } from "./checkTimeOutsMade";
import type { GameState } from "./GameState";
import { hasOwnClock } from "./hasOwnClock";
import { stopTurnClock } from "./stopTurnClock";
import { withChoiceTimeCharged } from "./withChoiceTimeCharged";

function withChoiceClockStopped(state: GameState, at: number): GameState {
  const choice = state.waitingChoice;
  if (!hasOwnClock(choice)) {
    return state;
  }
  return {
    ...withChoiceTimeCharged(state, { clock: state, by: choice.by, at }),
    choiceClockStartedAt: null,
    choiceClockUsedMs: choiceTimeUsedMsAt(state, at),
  };
}

export function closeMatch(state: GameState, at: number): GameState {
  checkTimeOutsMade(state, at, "close");
  return { ...stopTurnClock(withChoiceClockStopped(state, at), at), closedAt: at };
}
