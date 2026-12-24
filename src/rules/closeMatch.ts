import { clockViewOf } from "./clockViewOf";
import type { GameState } from "./GameState";
import { stopTurnClock } from "./stopTurnClock";

function choiceClockUsedMsAt(state: GameState, at: number): number {
  const { choiceClockStartedAt: startedAt, choiceClockUsedMs: usedMs } = state;
  return startedAt === null ? usedMs : usedMs + at - startedAt;
}

export function closeMatch(state: GameState, at: number): GameState {
  const deadline = clockViewOf(state)?.deadline ?? null;
  if (deadline !== null && deadline < at) {
    throw new Error("a match cannot close before the time-outs that are due are made");
  }
  return {
    ...stopTurnClock(state, at),
    closedAt: at,
    choiceClockStartedAt: null,
    choiceClockUsedMs: choiceClockUsedMsAt(state, at),
  };
}
