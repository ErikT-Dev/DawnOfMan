import { choiceTimeUsedMsAt } from "./choiceTimeUsedMsAt";
import { clockViewOf } from "./clockViewOf";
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
  const deadline = clockViewOf(state)?.deadline ?? null;
  if (deadline !== null && deadline < at) {
    throw new Error("a match cannot close before the time-outs that are due are made");
  }
  return { ...stopTurnClock(withChoiceClockStopped(state, at), at), closedAt: at };
}
