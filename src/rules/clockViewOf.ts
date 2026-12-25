import type { ClockView } from "../shared/ClockView";
import { CHOICE_FREE_TIME_MS } from "./CHOICE_FREE_TIME_MS";
import { choiceDeadlineOf } from "./choiceDeadlineOf";
import type { GameState } from "./GameState";
import { hasOwnClock } from "./hasOwnClock";
import { scaledMs } from "./scaledMs";
import { turnDeadlineOf } from "./turnDeadlineOf";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";

function choiceClockViewOf(state: GameState): ClockView | null {
  const choice = state.waitingChoice;
  const startedAt = state.choiceClockStartedAt;
  const deadline = choiceDeadlineOf(state);
  if (!hasOwnClock(choice) || startedAt === null || deadline === null) {
    return null;
  }
  return { kind: "choice", seat: choice.by, deadline, freeTimeEndsAt: startedAt + Math.max(0, scaledMs(state, CHOICE_FREE_TIME_MS) - state.choiceClockUsedMs) };
}

function turnClockViewOf(state: GameState): ClockView | null {
  const { usedMs, runningSince } = state.turnClock;
  const deadline = turnDeadlineOf(state);
  if (runningSince === null || deadline === null) {
    return null;
  }
  return {
    kind: "turn",
    seat: state.turn,
    deadline,
    freeTimeEndsAt:
      runningSince +
      state.turnFreeAgainMs +
      Math.max(0, scaledMs(state, turnFreeTimeMsOf(state.round)) - usedMs),
  };
}

export function clockViewOf(state: GameState): ClockView | null {
  if (state.winners !== null) {
    return null;
  }
  return choiceClockViewOf(state) ?? turnClockViewOf(state);
}
