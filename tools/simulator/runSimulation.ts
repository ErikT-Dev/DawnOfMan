import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import { readBudgetLimits } from "../harness/readBudgetLimits.ts";
import { cardTallyShortfalls } from "./cardTallyShortfalls.ts";
import { describeFailure } from "./describeFailure.ts";
import { fastestSlowestAction } from "./fastestSlowestAction.ts";
import { MEASURED_INVARIANTS } from "./MEASURED_INVARIANTS.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";
import { matchesToEndOptions } from "./matchesToEndOptions.ts";
import { SIMULATED_STARTS } from "./SIMULATED_STARTS.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";
import type { SimulationResults } from "./SimulationResults.ts";
import { simulateInParallel } from "./simulateInParallel.ts";
import { simulateMatch } from "./simulateMatch.ts";
import { simulationReport } from "./simulationReport.ts";
import { tallyShortfalls } from "./tallyShortfalls.ts";
import { timeTallyShortfalls } from "./timeTallyShortfalls.ts";

const BYTES_PER_KB = 1024;
const BYTES_PER_MB = 1024 * 1024;
const INCOMING_MESSAGES_PER_REQUEST = 20;
const HUNDREDTHS = 100;
const MS_PER_SECOND = 1000;
const MATCH_END_BUDGET = "simulated-match-ends";

function roundedUp(value: number): number {
  return Math.ceil(value * HUNDREDTHS) / HUNDREDTHS;
}

function randomMatchOptions(isPhaseEnd: boolean): ReadonlyArray<SimulationOptions> {
  const perCount = isPhaseEnd
    ? SIMULATION_COUNTS.phaseEndMatchesPerPlayerCount
    : SIMULATION_COUNTS.matchesPerPlayerCount;
  return PLAYER_COUNTS.flatMap((players, countIndex) =>
    [...Array(perCount).keys()].map((index) => ({
      seed: countIndex * perCount + index + 1,
      players,
      start: SIMULATED_STARTS[index % SIMULATED_STARTS.length] ?? "dealt",
      maxSteps: SIMULATION_COUNTS.stepsPerMatch,
      maxRounds: Number.POSITIVE_INFINITY,
      acceptedActions: Number.POSITIVE_INFINITY,
      hostileShare: SIMULATION_COUNTS.hostileShare,
      longestThinkMs: SIMULATION_COUNTS.longestThinkMs,
      shouldCheckInvariants: true,
    })),
  );
}

function sessionOptions(shouldCheckInvariants: boolean): SimulationOptions {
  return {
    seed: SIMULATION_COUNTS.sessionSeed,
    players: SIMULATION_COUNTS.sessionPlayers,
    start: "dealt",
    maxSteps: SIMULATION_COUNTS.sessionAcceptedActions * 2,
    maxRounds: Number.POSITIVE_INFINITY,
    acceptedActions: SIMULATION_COUNTS.sessionAcceptedActions,
    hostileShare: 0,
    longestThinkMs: SIMULATION_COUNTS.sessionLongestThinkMs,
    shouldCheckInvariants,
  };
}

function highestOf(
  played: ReadonlyArray<PlayedMatch>,
  pick: (entry: PlayedMatch) => number,
): number {
  return Math.max(...played.map(pick));
}

function alarmWritesPerTurn(played: ReadonlyArray<PlayedMatch>): number {
  const writes = played.reduce((sum, { match }) => sum + match.timeTally.alarmWrites, 0);
  const turns = played.reduce((sum, { match }) => sum + match.timeTally.turns, 0);
  return roundedUp(writes / turns);
}

function awakeSecondsPerAction({ match }: PlayedMatch): number {
  const { awakeMs, turnTimeOuts, choiceTimeOuts } = match.timeTally;
  const playerActions = match.accepted - turnTimeOuts - choiceTimeOuts;
  return roundedUp(awakeMs / MS_PER_SECOND / playerActions);
}

function firstFailures(played: ReadonlyArray<PlayedMatch>, id: string): ReadonlyArray<string> {
  for (const entry of played) {
    const failure = entry.match.failures.find((candidate) => candidate.id === id);
    if (failure !== undefined) {
      return [describeFailure(entry, failure)];
    }
  }
  return [];
}

function roundShortfalls(played: ReadonlyArray<PlayedMatch>): ReadonlyArray<string> {
  return PLAYER_COUNTS.flatMap((players) => {
    const rounds = played
      .filter(({ options }) => options.players === players)
      .reduce((total, { match }) => total + match.roundsCompleted, 0);
    return rounds < SIMULATION_COUNTS.phaseEndRoundsPerPlayerCount
      ? [
          `the ${String(players)}-player matches completed ${String(rounds)} rounds, short of ${String(SIMULATION_COUNTS.phaseEndRoundsPerPlayerCount)}`,
        ]
      : [];
  });
}

function roundLimitOfMatchEnds(): number {
  const limit = readBudgetLimits()[MATCH_END_BUDGET];
  if (limit === undefined) {
    throw new Error(`harness/budgets.yaml has no limit for ${MATCH_END_BUDGET}`);
  }
  return limit;
}

function unendedMatches(
  toEnd: ReadonlyArray<PlayedMatch>,
  roundLimit: number,
): ReadonlyArray<string> {
  return toEnd
    .filter(({ match }) => !match.hasEnded)
    .map(
      ({ options }) =>
        `the ${String(options.players)}-player match of seed ${String(options.seed)} did not end within ${String(roundLimit)} rounds`,
    );
}

function sessionShortfall(session: PlayedMatch): ReadonlyArray<string> {
  return session.match.accepted < SIMULATION_COUNTS.sessionAcceptedActions
    ? [
        `the simulated session ended after ${String(session.match.accepted)} accepted actions, short of ${String(SIMULATION_COUNTS.sessionAcceptedActions)}`,
      ]
    : [];
}

function phaseEndShortfalls(
  matches: ReadonlyArray<PlayedMatch>,
  toEnd: ReadonlyArray<PlayedMatch>,
): ReadonlyArray<string> {
  return [
    ...roundShortfalls(matches),
    ...tallyShortfalls([...matches, ...toEnd]),
    ...timeTallyShortfalls([...matches, ...toEnd]),
    ...cardTallyShortfalls(matches),
  ];
}

export async function runSimulation(isPhaseEnd: boolean): Promise<SimulationResults> {
  const roundLimit = roundLimitOfMatchEnds();
  const toEndOptions = matchesToEndOptions(isPhaseEnd, roundLimit);
  const [session, ...others] = await simulateInParallel([
    sessionOptions(true),
    ...toEndOptions,
    ...randomMatchOptions(isPhaseEnd),
  ]);
  if (session === undefined) {
    throw new Error("the simulation played no session");
  }
  const toEnd = others.slice(0, toEndOptions.length);
  const matches = others.slice(toEndOptions.length);
  const played = [...matches, ...toEnd, session];
  const timings = Array.from(
    { length: SIMULATION_COUNTS.timingRepeats },
    () => simulateMatch(sessionOptions(false)).actionMilliseconds,
  );
  return {
    invariants: MEASURED_INVARIANTS.map((id) => ({ id, problems: firstFailures(played, id) })),
    measurements: [
      {
        budget: "rows-written-per-action",
        value: highestOf(played, ({ match }) => match.mostRowsWrittenPerAction),
      },
      {
        budget: "room-requests-per-session",
        value:
          session.match.connects +
          session.match.timeTally.alarmRuns +
          Math.ceil(session.match.messagesSent / INCOMING_MESSAGES_PER_REQUEST),
      },
      { budget: "alarm-writes-per-turn", value: alarmWritesPerTurn(played) },
      { budget: "awake-seconds-per-action", value: awakeSecondsPerAction(session) },
      { budget: "server-cpu-per-action", value: roundedUp(fastestSlowestAction(timings)) },
      {
        budget: "state-row-size",
        value: roundedUp(
          highestOf(played, ({ match }) => match.largestStateRowBytes) / BYTES_PER_KB,
        ),
      },
      { budget: MATCH_END_BUDGET, value: highestOf(toEnd, ({ match }) => match.roundsPlayed) },
      {
        budget: "saved-match-size",
        value: roundedUp(highestOf(played, ({ match }) => match.savedMatchBytes) / BYTES_PER_MB),
      },
    ],
    problems: [
      ...sessionShortfall(session),
      ...unendedMatches(toEnd, roundLimit),
      ...(isPhaseEnd ? phaseEndShortfalls(matches, toEnd) : []),
    ],
    reportSection: simulationReport(matches, toEnd, session),
  };
}
