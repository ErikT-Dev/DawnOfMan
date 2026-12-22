import { TIME_BANK_START_MS } from "./TIME_BANK_START_MS";
import type { GameState } from "./GameState";
import { stopTurnClock } from "./stopTurnClock";
import { turnFreeTimeMsOf } from "./turnFreeTimeMsOf";
import { updateTribe } from "./updateTribe";

export function endTurnClock(state: GameState, at: number): GameState {
  if (state.turnClock.runningSince === null) {
    return state;
  }
  const stopped = stopTurnClock(state, at);
  const unusedFreeMs = Math.max(0, turnFreeTimeMsOf(state.round) - stopped.turnClock.usedMs);
  return updateTribe(stopped, state.turn, (tribe) => ({
    ...tribe,
    timeBankMs: Math.min(TIME_BANK_START_MS, tribe.timeBankMs + unusedFreeMs),
  }));
}
