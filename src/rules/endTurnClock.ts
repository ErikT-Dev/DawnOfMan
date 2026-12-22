import { TIME_BANK_START_MS } from "./TIME_BANK_START_MS";
import type { GameState } from "./GameState";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";

export function endTurnClock(state: GameState, at: number): GameState {
  const { usedMs, runningSince } = state.turnClock;
  if (runningSince === null) {
    return state;
  }
  const elapsedMs = usedMs + at - runningSince;
  const freeMs = turnFreeTimeMsOf(state.round);
  const bankUsedMs = Math.max(0, elapsedMs - freeMs);
  const unusedFreeMs = Math.max(0, freeMs - elapsedMs);
  return {
    ...state,
    turnClock: { usedMs: elapsedMs, runningSince: null },
    tribes: state.tribes.map((tribe) =>
      tribe.seat === state.turn
        ? {
            ...tribe,
            timeBankMs: Math.min(TIME_BANK_START_MS, tribe.timeBankMs - bankUsedMs + unusedFreeMs),
          }
        : tribe,
    ),
  };
}
