import { CHOICE_FREE_TIME_MS } from "./CHOICE_FREE_TIME_MS";
import { CHOICE_TIME_MS } from "./CHOICE_TIME_MS";
import type { GameState } from "./GameState";
import { hasOwnClock } from "./hasOwnClock";
import { seatTribeOf } from "./seatTribeOf";

export function choiceDeadlineOf(state: GameState): number | null {
  const choice = state.waitingChoice;
  const startedAt = state.choiceClockStartedAt;
  if (!hasOwnClock(choice) || startedAt === null) {
    return null;
  }
  const bankMs = seatTribeOf(state, choice.by).timeBankMs;
  return startedAt + Math.min(CHOICE_TIME_MS, CHOICE_FREE_TIME_MS + bankMs);
}
