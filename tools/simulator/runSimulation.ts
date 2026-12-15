import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import { cardTallyShortfalls } from "./cardTallyShortfalls.ts";
import { describeFailure } from "./describeFailure.ts";
import { fastestSlowestAction } from "./fastestSlowestAction.ts";
import { MEASURED_INVARIANTS } from "./MEASURED_INVARIANTS.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";
import { SIMULATED_STARTS } from "./SIMULATED_STARTS.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";
import type { SimulationResults } from "./SimulationResults.ts";
import { simulateMatch } from "./simulateMatch.ts";
import { simulationReport } from "./simulationReport.ts";
import { tallyShortfalls } from "./tallyShortfalls.ts";

const BYTES_PER_KB = 1024;
const BYTES_PER_MB = 1024 * 1024;
const INCOMING_MESSAGES_PER_REQUEST = 20;
const HUNDREDTHS = 100;

function roundedUp(value: number): number {
  return Math.ceil(value * HUNDREDTHS) / HUNDREDTHS;
}

function play(options: SimulationOptions): PlayedMatch {
  return { options, match: simulateMatch(options) };
}

function randomMatches(isPhaseEnd: boolean): ReadonlyArray<PlayedMatch> {
  const perCount = isPhaseEnd
    ? SIMULATION_COUNTS.phaseEndMatchesPerPlayerCount
    : SIMULATION_COUNTS.matchesPerPlayerCount;
  return PLAYER_COUNTS.flatMap((players, countIndex) =>
    [...Array(perCount).keys()].map((index) =>
      play({
        seed: countIndex * perCount + index + 1,
        players,
        start: SIMULATED_STARTS[index % SIMULATED_STARTS.length] ?? "dealt",
        maxSteps: SIMULATION_COUNTS.stepsPerMatch,
        acceptedActions: Number.POSITIVE_INFINITY,
        hostileShare: SIMULATION_COUNTS.hostileShare,
        shouldCheckInvariants: true,
      }),
    ),
  );
}

function sessionOptions(shouldCheckInvariants: boolean): SimulationOptions {
  return {
    seed: SIMULATION_COUNTS.sessionSeed,
    players: SIMULATION_COUNTS.sessionPlayers,
    start: "dealt",
    maxSteps: SIMULATION_COUNTS.sessionAcceptedActions * 2,
    acceptedActions: SIMULATION_COUNTS.sessionAcceptedActions,
    hostileShare: 0,
    shouldCheckInvariants,
  };
}

function highestOf(
  played: ReadonlyArray<PlayedMatch>,
  pick: (entry: PlayedMatch) => number,
): number {
  return Math.max(...played.map(pick));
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

function sessionShortfall(session: PlayedMatch): ReadonlyArray<string> {
  return session.match.accepted < SIMULATION_COUNTS.sessionAcceptedActions
    ? [
        `the simulated session ended after ${String(session.match.accepted)} accepted actions, short of ${String(SIMULATION_COUNTS.sessionAcceptedActions)}`,
      ]
    : [];
}

export function runSimulation(isPhaseEnd: boolean): SimulationResults {
  const session = play(sessionOptions(true));
  const matches = randomMatches(isPhaseEnd);
  const played = [...matches, session];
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
          Math.ceil(session.match.messagesSent / INCOMING_MESSAGES_PER_REQUEST),
      },
      { budget: "server-cpu-per-action", value: roundedUp(fastestSlowestAction(timings)) },
      {
        budget: "state-row-size",
        value: roundedUp(
          highestOf(played, ({ match }) => match.largestStateRowBytes) / BYTES_PER_KB,
        ),
      },
      {
        budget: "saved-match-size",
        value: roundedUp(highestOf(played, ({ match }) => match.savedMatchBytes) / BYTES_PER_MB),
      },
    ],
    problems: [
      ...sessionShortfall(session),
      ...(isPhaseEnd
        ? [
            ...roundShortfalls(matches),
            ...tallyShortfalls(matches),
            ...cardTallyShortfalls(matches),
          ]
        : []),
    ],
    reportSection: simulationReport(matches, session),
  };
}
