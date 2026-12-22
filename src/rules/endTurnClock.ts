import { TIME_BANK_START_MS } from "./TIME_BANK_START_MS";
import type { GameState } from "./GameState";
import { scaledMs } from "./scaledMs";
import { stopTurnClock } from "./stopTurnClock";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";
import { updateTribe } from "./updateTribe";

export function endTurnClock(state: GameState, at: number): GameState {
  if (state.turnClock.runningSince === null) {
    return state;
  }
  const stopped = stopTurnClock(state, at);
  const freeMs = scaledMs(state, turnFreeTimeMsOf(state.round));
  const unusedFreeMs = Math.max(0, freeMs - stopped.turnClock.usedMs);
  return updateTribe(stopped, state.turn, (tribe) => ({
    ...tribe,
    timeBankMs: Math.min(scaledMs(state, TIME_BANK_START_MS), tribe.timeBankMs + unusedFreeMs),
  }));
}
