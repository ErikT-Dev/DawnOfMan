import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import { readBudgetLimits } from "../harness/readBudgetLimits.ts";
import { MATCH_END_BUDGET } from "./MATCH_END_BUDGET.ts";
import { matchesToEndOptions } from "./matchesToEndOptions.ts";
import type { PlayedSimulation } from "./PlayedSimulation.ts";
import { sessionOptions } from "./sessionOptions.ts";
import { SIMULATED_STARTS } from "./SIMULATED_STARTS.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";
import { simulateInParallel } from "./simulateInParallel.ts";

type MatchStart = Pick<SimulationOptions, "seed" | "players" | "start" | "maxSteps">;

function randomMatch(start: MatchStart): SimulationOptions {
  return {
    ...start,
    maxRounds: Number.POSITIVE_INFINITY,
    acceptedActions: Number.POSITIVE_INFINITY,
    hostileShare: SIMULATION_COUNTS.hostileShare,
    reorderShare: SIMULATION_COUNTS.reorderShare,
    undoShare: SIMULATION_COUNTS.undoShare,
    leavingShare: SIMULATION_COUNTS.leavingShare,
    leavingWhileClosedShare: SIMULATION_COUNTS.leavingWhileClosedShare,
    closeVoteShare: SIMULATION_COUNTS.closeVoteShare,
    longestThinkMs: SIMULATION_COUNTS.longestThinkMs,
    shouldCheckInvariants: true,
  };
}

function randomMatchOptions(isPhaseEnd: boolean): ReadonlyArray<SimulationOptions> {
  const perCount = isPhaseEnd
    ? SIMULATION_COUNTS.phaseEndMatchesPerPlayerCount
    : SIMULATION_COUNTS.matchesPerPlayerCount;
  const maxSteps = isPhaseEnd
    ? SIMULATION_COUNTS.phaseEndStepsPerMatch
    : SIMULATION_COUNTS.stepsPerMatch;
  return PLAYER_COUNTS.flatMap((players, countIndex) =>
    [...Array(perCount).keys()].map((index) =>
      randomMatch({
        seed: countIndex * perCount + index + 1,
        players,
        start: SIMULATED_STARTS[index % SIMULATED_STARTS.length] ?? "dealt",
        maxSteps,
      }),
    ),
  );
}

function settledMatchOptions(isPhaseEnd: boolean): ReadonlyArray<SimulationOptions> {
  const perCount = isPhaseEnd
    ? SIMULATION_COUNTS.phaseEndSettledMatchesPerPlayerCount
    : SIMULATION_COUNTS.settledMatchesPerPlayerCount;
  return PLAYER_COUNTS.flatMap((players) =>
    [...Array(perCount).keys()].map((index) =>
      randomMatch({
        seed: index + 1,
        players,
        start: "settled",
        maxSteps: SIMULATION_COUNTS.settledStepsPerMatch,
      }),
    ),
  );
}

function roundLimitOfMatchEnds(): number {
  const limit = readBudgetLimits()[MATCH_END_BUDGET];
  if (limit === undefined) {
    throw new Error(`harness/budgets.yaml has no limit for ${MATCH_END_BUDGET}`);
  }
  return limit;
}

export async function playSimulation(isPhaseEnd: boolean): Promise<PlayedSimulation> {
  const roundLimit = roundLimitOfMatchEnds();
  const toEndOptions = matchesToEndOptions(isPhaseEnd, roundLimit);
  const [session, ...others] = await simulateInParallel([
    sessionOptions(true),
    ...toEndOptions,
    ...randomMatchOptions(isPhaseEnd),
    ...settledMatchOptions(isPhaseEnd),
  ]);
  if (session === undefined) {
    throw new Error("the simulation played no session");
  }
  return {
    session,
    toEnd: others.slice(0, toEndOptions.length),
    matches: others.slice(toEndOptions.length),
    roundLimit,
  };
}
