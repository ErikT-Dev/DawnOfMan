import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";

export function matchesToEndOptions(
  isPhaseEnd: boolean,
  roundLimit: number,
): ReadonlyArray<SimulationOptions> {
  const perCount = isPhaseEnd
    ? SIMULATION_COUNTS.phaseEndMatchesToEndPerPlayerCount
    : SIMULATION_COUNTS.matchesToEndPerPlayerCount;
  return PLAYER_COUNTS.flatMap((players) =>
    [...Array(perCount).keys()].map((index) => ({
      seed: index + 1,
      players,
      start: "dealt",
      maxSteps: Number.POSITIVE_INFINITY,
      maxRounds: roundLimit,
      acceptedActions: Number.POSITIVE_INFINITY,
      hostileShare: SIMULATION_COUNTS.hostileShare,
      reorderShare: 0,
      undoShare: SIMULATION_COUNTS.undoShare,
      leavingShare: 0,
      leavingWhileClosedShare: 0,
      closeVoteShare: SIMULATION_COUNTS.closeVoteShare,
      longestThinkMs: SIMULATION_COUNTS.longestThinkMs,
      shouldCheckInvariants: true,
    })),
  );
}
