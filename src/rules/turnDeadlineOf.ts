import type { GameState } from "./GameState";
import { scaledMs } from "./scaledMs";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";
import { turnTimeLimitMsOf } from "./turnTimeLimitMsOf";
import { turnTribeOf } from "./turnTribeOf";

export function turnDeadlineOf(state: GameState): number | null {
  const { usedMs, runningSince } = state.turnClock;
  if (runningSince === null) {
    return null;
  }
  const freeLeftMs = Math.max(0, scaledMs(state, turnFreeTimeMsOf(state.round)) - usedMs);
  const allowedMs = Math.min(
    scaledMs(state, turnTimeLimitMsOf(state.round)) - usedMs,
    freeLeftMs + turnTribeOf(state).timeBankMs,
  );
  return runningSince + state.turnFreeAgainMs + allowedMs;
}
