import { clockViewOf } from "../../src/rules/clockViewOf.ts";
import { createSeededRng } from "../../src/rules/createSeededRng.ts";
import type { Rng } from "../../src/rules/Rng.ts";
import { handleRoomMessage } from "../../src/server/handleRoomMessage.ts";
import { makeDueTimeOuts } from "../../src/server/makeDueTimeOuts.ts";
import type { RoomMessageOutcome } from "../../src/server/RoomMessageOutcome.ts";
import { viewMessageFor } from "../../src/server/viewMessageFor.ts";
import { buildSimulatedStep } from "./buildSimulatedStep.ts";
import { findSaveProblems } from "./findSaveProblems.ts";
import { findStateProblems } from "./findStateProblems.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { leavingAtRandom } from "./leavingAtRandom.ts";
import { moveSimulatedAlarm } from "./moveSimulatedAlarm.ts";
import { nextStepTime } from "./nextStepTime.ts";
import { SIMULATED_STEP_KINDS } from "./SIMULATED_STEP_KINDS.ts";
import type { SimulatedMatch } from "./SimulatedMatch.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { SimulatedStepKind } from "./SimulatedStepKind.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";
import type { SimulationRun } from "./SimulationRun.ts";
import { startSimulationRun } from "./startSimulationRun.ts";
import { callOrAnswerCloseVote } from "./callOrAnswerCloseVote.ts";
import { isVoteStepNext } from "./isVoteStepNext.ts";
import { closeWhenAccepted } from "./closeWhenAccepted.ts";
import { deliverMessages } from "./deliverMessages.ts";
import { findOutcomeProblems } from "./findOutcomeProblems.ts";
import { keepOutcome } from "./keepOutcome.ts";
import { playLeaving } from "./playLeaving.ts";
import { playWhileClosed } from "./playWhileClosed.ts";
import { tokenOfSeat } from "./tokenOfSeat.ts";
import { wakeRoom } from "./wakeRoom.ts";

const SIMULATION_STARTED_AT = 0;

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
    run.now,
  );
  keepOutcome(run, outcome);
  if (outcome.accepted === null) {
    run.rejected += outcome.reply.type === "rejected" ? 1 : 0;
    return outcome;
  }
  run.actionMilliseconds.push(performance.now() - startedAt);
  run.lastActionMessages.set(step.seat, step.raw);
  return outcome;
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

function keepTimeOut(
  run: SimulationRun,
  timeOut: RoomMessageOutcome,
): ReadonlyArray<InvariantFinding> {
  const before = run.memory.room;
  const kind = clockViewOf(before.state)?.kind;
  run.timeTally = {
    ...run.timeTally,
    turnTimeOuts: run.timeTally.turnTimeOuts + (kind === "turn" ? 1 : 0),
    choiceTimeOuts: run.timeTally.choiceTimeOuts + (kind === "choice" ? 1 : 0),
  };
  keepOutcome(run, timeOut);
  return findOutcomeProblems(
    run,
    before,
    timeOut,
    deliverMessages(run, timeOut.room, timeOut.views),
  );
}

function endOverdueCloseVote(run: SimulationRun, now: number): void {
  const endsAt = run.closeVotes.endsAt();
  if (endsAt !== null && endsAt <= now) {
    run.closeVotes.end();
    run.tally = { ...run.tally, closeVotesRunOut: run.tally.closeVotesRunOut + 1 };
  }
}

function runDueAlarms(run: SimulationRun, until: number): ReadonlyArray<InvariantFinding> {
  while (run.alarmAt !== null && run.alarmAt <= until) {
    const ranAt = run.alarmAt;
    run.alarmAt = null;
    wakeRoom(run, ranAt);
    run.timeTally = { ...run.timeTally, alarmRuns: run.timeTally.alarmRuns + 1 };
    const findings = makeDueTimeOuts(run.memory.room, ranAt).flatMap((timeOut) =>
      keepTimeOut(run, timeOut),
    );
    endOverdueCloseVote(run, ranAt);
    moveSimulatedAlarm(run);
    if (findings.length > 0) {
      return findings;
    }
  }
  return [];
}

function playVoteStep(run: SimulationRun): ReadonlyArray<InvariantFinding> {
  const votedAt = run.now + Math.floor(run.closingRng() * run.options.longestThinkMs);
  const alarmFindings = runDueAlarms(run, votedAt);
  if (alarmFindings.length > 0 || run.memory.room.state.winners !== null) {
    return alarmFindings;
  }
  run.now = votedAt;
  wakeRoom(run, votedAt);
  run.stepLog.push(callOrAnswerCloseVote(run));
  const closingFindings = closeWhenAccepted(run);
  moveSimulatedAlarm(run);
  return closingFindings;
}

function playStep(run: SimulationRun, rng: Rng): ReadonlyArray<InvariantFinding> {
  if (run.memory.room.state.closedAt !== null) {
    return playWhileClosed(run);
  }
  if (isVoteStepNext(run)) {
    return playVoteStep(run);
  }
  const sentAt = nextStepTime(run, rng);
  const alarmFindings = runDueAlarms(run, sentAt);
  if (alarmFindings.length > 0) {
    return alarmFindings;
  }
  run.now = sentAt;
  wakeRoom(run, sentAt);
  const leaving = leavingAtRandom(run, run.options.leavingShare);
  if (leaving !== null) {
    return playLeaving(run, leaving);
  }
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
  moveSimulatedAlarm(run);
  const leaks = deliverMessages(run, outcome.room, [
    { seat: step.seat, message: outcome.reply },
    ...outcome.views,
  ]);
  return findOutcomeProblems(run, before, outcome, leaks);
}

export function simulateMatch(options: SimulationOptions): SimulatedMatch {
  const rng = createSeededRng(options.seed);
  const run = startSimulationRun(options);
  const { room } = run.memory;
  const connected = room.players.map((player) => ({
    seat: player.seat,
    message: viewMessageFor(room.state, player, SIMULATION_STARTED_AT),
  }));
  wakeRoom(run, SIMULATION_STARTED_AT);
  moveSimulatedAlarm(run);
  let findings = [...deliverMessages(run, room, connected), ...findStateProblems(room.state)];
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
    timeTally: run.timeTally,
  };
}
