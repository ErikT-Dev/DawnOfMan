import type { GameState } from "./GameState";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";
import { updateTribe } from "./updateTribe";

export function stopTurnClock(state: GameState, at: number): GameState {
  const { usedMs, runningSince } = state.turnClock;
  if (runningSince === null) {
    return state;
  }
  const elapsedMs = usedMs + at - runningSince;
  const freeMs = turnFreeTimeMsOf(state.round);
  const bankUsedMs = Math.max(0, elapsedMs - freeMs) - Math.max(0, usedMs - freeMs);
  return updateTribe(
    { ...state, turnClock: { usedMs: elapsedMs, runningSince: null } },
    state.turn,
    (tribe) => ({ ...tribe, timeBankMs: Math.max(0, tribe.timeBankMs - bankUsedMs) }),
  );
}
