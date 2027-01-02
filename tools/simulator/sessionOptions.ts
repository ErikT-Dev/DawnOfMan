import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";

export function sessionOptions(shouldCheckInvariants: boolean): SimulationOptions {
  return {
    seed: SIMULATION_COUNTS.sessionSeed,
    players: SIMULATION_COUNTS.sessionPlayers,
    start: "dealt",
    maxSteps: SIMULATION_COUNTS.sessionAcceptedActions * 2,
    maxRounds: Number.POSITIVE_INFINITY,
    acceptedActions: SIMULATION_COUNTS.sessionAcceptedActions,
    hostileShare: 0,
    reorderShare: 0,
    undoShare: SIMULATION_COUNTS.undoShare,
    leavingShare: 0,
    leavingWhileClosedShare: 0,
    closeVoteShare: 0,
    longestThinkMs: SIMULATION_COUNTS.sessionLongestThinkMs,
    shouldCheckInvariants,
  };
}
