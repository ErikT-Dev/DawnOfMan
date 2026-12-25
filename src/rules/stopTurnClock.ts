import type { GameState } from "./GameState";
import { scaledMs } from "./scaledMs";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";
import { updateTribe } from "./updateTribe";

export function stopTurnClock(state: GameState, at: number): GameState {
  const { usedMs, runningSince } = state.turnClock;
  if (runningSince === null) {
    return state;
  }
  const ranMs = at - runningSince;
  const elapsedMs = usedMs + Math.max(0, ranMs - state.turnFreeAgainMs);
  const freeMs = scaledMs(state, turnFreeTimeMsOf(state.round));
  const bankUsedMs = Math.max(0, elapsedMs - freeMs) - Math.max(0, usedMs - freeMs);
  return updateTribe(
    {
      ...state,
      turnClock: { usedMs: elapsedMs, runningSince: null },
      turnFreeAgainMs: Math.max(0, state.turnFreeAgainMs - ranMs),
    },
    state.turn,
    (tribe) => ({ ...tribe, timeBankMs: Math.max(0, tribe.timeBankMs - bankUsedMs) }),
  );
}
