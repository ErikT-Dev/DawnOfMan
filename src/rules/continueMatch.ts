import { CHOICE_FREE_TIME_MS } from "./CHOICE_FREE_TIME_MS";
import type { GameState } from "./GameState";
import { hasOwnClock } from "./hasOwnClock";
import { scaledMs } from "./scaledMs";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";

export function continueMatch(state: GameState, at: number): GameState {
  if (state.closedAt === null) {
    throw new Error("only a closed match can continue");
  }
  const continued = { ...state, closedAt: null };
  return hasOwnClock(state.waitingChoice)
    ? { ...continued, choiceClockStartedAt: at + scaledMs(state, CHOICE_FREE_TIME_MS) }
    : {
        ...continued,
        turnClock: { ...state.turnClock, runningSince: at },
        turnFreeAgainMs: scaledMs(state, turnFreeTimeMsOf(state.round)),
      };
}
