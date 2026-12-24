import { CHOICE_FREE_TIME_MS } from "./CHOICE_FREE_TIME_MS";
import { CHOICE_TIME_MS } from "./CHOICE_TIME_MS";
import type { GameState } from "./GameState";
import { hasOwnClock } from "./hasOwnClock";
import { scaledMs } from "./scaledMs";
import { seatTribeOf } from "./seatTribeOf";

export function choiceDeadlineOf(state: GameState): number | null {
  const choice = state.waitingChoice;
  const { choiceClockStartedAt: startedAt, choiceClockUsedMs: usedMs } = state;
  if (!hasOwnClock(choice) || startedAt === null) {
    return null;
  }
  const bankMs = seatTribeOf(state, choice.by).timeBankMs;
  return (
    startedAt +
    Math.min(
      scaledMs(state, CHOICE_TIME_MS) - usedMs,
      Math.max(0, scaledMs(state, CHOICE_FREE_TIME_MS) - usedMs) + bankMs,
    )
  );
}
