import type { GameState } from "./GameState";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";
import { turnTimeLimitMsOf } from "./turnTimeLimitMsOf";
import { turnTribeOf } from "./turnTribeOf";

export function turnDeadlineOf(state: GameState): number | null {
  const { usedMs, runningSince } = state.turnClock;
  if (runningSince === null) {
    return null;
  }
  const allowedMs = Math.min(
    turnTimeLimitMsOf(state.round),
    turnFreeTimeMsOf(state.round) + turnTribeOf(state).timeBankMs,
  );
  return runningSince + allowedMs - usedMs;
}
