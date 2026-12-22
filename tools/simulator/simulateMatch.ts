import { createSeededRng } from "../../src/rules/createSeededRng.ts";
import type { Rng } from "../../src/rules/Rng.ts";
import { handleRoomMessage } from "../../src/server/handleRoomMessage.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { RoomMessageOutcome } from "../../src/server/RoomMessageOutcome.ts";
import { saveAcceptedAction } from "../../src/server/saveAcceptedAction.ts";
import { viewMessageFor } from "../../src/server/viewMessageFor.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { ServerMessage } from "../../src/shared/ServerMessage.ts";
import { buildSimulatedStep } from "./buildSimulatedStep.ts";
import { findLeaks } from "./findLeaks.ts";
import { findSaveProblems } from "./findSaveProblems.ts";
import { findStateProblems } from "./findStateProblems.ts";
import { findStepProblems } from "./findStepProblems.ts";
import { findStepSaveProblems } from "./findStepSaveProblems.ts";
import { findViewProblems } from "./findViewProblems.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { SIMULATED_STEP_KINDS } from "./SIMULATED_STEP_KINDS.ts";
import type { SimulatedMatch } from "./SimulatedMatch.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { SimulatedStepKind } from "./SimulatedStepKind.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";
import type { SimulationRun } from "./SimulationRun.ts";
import { tallyAcceptedAction } from "./tallyAcceptedAction.ts";
import { tallyCardAction } from "./tallyCardAction.ts";
import { startSimulationRun } from "./startSimulationRun.ts";

const SIMULATED_MS_PER_STEP = 1000;
const SIMULATION_STARTED_AT = 0;

type Delivery = {
  readonly seat: Seat;
  readonly message: ServerMessage;
};

function tokenOfSeat(run: SimulationRun, seat: Seat): string {
  const account = run.memory.room.players.find((player) => player.seat === seat)?.account;
  return [...run.tokens].find(([, owner]) => owner === account)?.[0] ?? "";
}

function deliver(
  run: SimulationRun,
  room: RoomMatch,
  deliveries: ReadonlyArray<Delivery>,
): ReadonlyArray<InvariantFinding> {
  return deliveries.flatMap(({ seat, message }) => {
    if (message.type === "view") {
      run.heldViews.set(seat, message.view);
    }
    if (!run.options.shouldCheckInvariants) {
      return [];
    }
    const otherTokens = room.players
      .filter((player) => player.seat !== seat)
      .map((player) => tokenOfSeat(run, player.seat));
    return findLeaks(message, { state: room.state, seat, seed: run.options.seed, otherTokens });
  });
}

function chooseKind(run: SimulationRun, rng: Rng): SimulatedStepKind | "normal" {
  if (rng() >= run.options.hostileShare) {
    return "normal";
  }
  return SIMULATED_STEP_KINDS[Math.floor(rng() * SIMULATED_STEP_KINDS.length)] ?? "normal";
}

function sendStep(run: SimulationRun, step: SimulatedStep): RoomMessageOutcome {
  const startedAt = performance.now();
  const outcome = handleRoomMessage(
    run.memory.room,
    step.raw,
    (token) => run.tokens.get(token) ?? null,
    run.stepLog.length * SIMULATED_MS_PER_STEP,
  );
  if (outcome.accepted === null) {
    run.memory = { ...run.memory, room: outcome.room };
    run.rejected += outcome.reply.type === "rejected" ? 1 : 0;
    return outcome;
  }
  const states = { before: run.memory.room.state, after: outcome.room.state };
  run.tally = tallyAcceptedAction(run.tally, outcome.accepted.action, states);
  run.cardTally = tallyCardAction(run.cardTally, outcome.accepted.action, states);
  run.memory = { room: outcome.room, actionCount: run.memory.actionCount + 1 };
  const rows = saveAcceptedAction(run.storage.sql, run.memory, outcome.accepted);
  run.actionMilliseconds.push(performance.now() - startedAt);
  run.mostRowsWritten = Math.max(run.mostRowsWritten, rows);
  run.largestStateRowBytes = Math.max(run.largestStateRowBytes, run.storage.stateRowBytes());
  run.lastActionMessages.set(step.seat, step.raw);
  return outcome;
}

function checkStepSave(run: SimulationRun, room: RoomMatch): ReadonlyArray<InvariantFinding> {
  const { findings, replay } = findStepSaveProblems(run.storage.sql, room, run.replay);
  run.replay = replay;
  return findings;
}

function finalSaveProblems(
  run: SimulationRun,
  findings: ReadonlyArray<InvariantFinding>,
): ReadonlyArray<InvariantFinding> {
  if (!run.options.shouldCheckInvariants || findings.length > 0) {
    return findings;
  }
  return findSaveProblems(run.storage.sql, run.memory.room, run.options.start);
}

function playStep(run: SimulationRun, rng: Rng): ReadonlyArray<InvariantFinding> {
  const before = run.memory.room;
  const step = buildSimulatedStep(
    {
      actingSeat: before.state.waitingChoice?.by ?? before.state.turn,
      seats: before.players.map(({ seat }) => seat),
      heldViews: run.heldViews,
      lastActionMessages: run.lastActionMessages,
      tokenOf: (seat) => tokenOfSeat(run, seat),
      stepNumber: run.stepLog.length + 1,
      rng,
    },
    chooseKind(run, rng),
  );
  run.stepLog.push(step.description);
  const outcome = sendStep(run, step);
  const leaks = deliver(run, outcome.room, [
    { seat: step.seat, message: outcome.reply },
    ...outcome.views,
  ]);
  if (!run.options.shouldCheckInvariants) {
    return [];
  }
  return [
    ...leaks,
    ...findStateProblems(outcome.room.state),
    ...findStepProblems(before, outcome.room, outcome.accepted !== null),
    ...findViewProblems(outcome.room, run.heldViews),
    ...(outcome.accepted === null ? [] : checkStepSave(run, outcome.room)),
  ];
}

export function simulateMatch(options: SimulationOptions): SimulatedMatch {
  const rng = createSeededRng(options.seed);
  const run = startSimulationRun(options);
  const { room } = run.memory;
  const connected = room.players.map((player) => ({
    seat: player.seat,
    message: viewMessageFor(room.state, player, SIMULATION_STARTED_AT),
  }));
  let findings = [...deliver(run, room, connected), ...findStateProblems(room.state)];
  while (
    findings.length === 0 &&
    run.memory.room.state.winners === null &&
    run.stepLog.length < options.maxSteps &&
    run.memory.room.state.round - 1 <= options.maxRounds &&
    run.memory.actionCount < options.acceptedActions
  ) {
    findings = [...playStep(run, rng)];
  }
  findings = [...finalSaveProblems(run, findings)];
  const savedMatchBytes = run.storage.savedMatchBytes();
  run.storage.close();
  const failures = findings.map((finding) => ({
    ...finding,
    step: run.stepLog.length,
    stepLog: run.stepLog,
  }));
  return {
    failures: options.shouldCheckInvariants ? failures : [],
    steps: run.stepLog.length,
    roundsCompleted: run.memory.room.state.round - 1,
    roundsPlayed: run.memory.room.state.round - (run.memory.room.state.winners === null ? 1 : 0),
    hasEnded: run.memory.room.state.winners !== null,
    accepted: run.memory.actionCount,
    rejected: run.rejected,
    messagesSent: run.stepLog.length,
    connects: room.players.length,
    mostRowsWrittenPerAction: run.mostRowsWritten,
    largestStateRowBytes: run.largestStateRowBytes,
    savedMatchBytes,
    actionMilliseconds: run.actionMilliseconds,
    tally: run.tally,
    cardTally: run.cardTally,
  };
}
