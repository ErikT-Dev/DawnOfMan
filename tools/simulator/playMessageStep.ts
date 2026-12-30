import { handleRoomMessage } from "../../src/server/handleRoomMessage.ts";
import type { RoomMessageOutcome } from "../../src/server/RoomMessageOutcome.ts";
import { deliverMessages } from "./deliverMessages.ts";
import { findOutcomeProblems } from "./findOutcomeProblems.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { keepOutcome } from "./keepOutcome.ts";
import { moveSimulatedAlarm } from "./moveSimulatedAlarm.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { SimulationRun } from "./SimulationRun.ts";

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

export function playMessageStep(
  run: SimulationRun,
  step: SimulatedStep,
): ReadonlyArray<InvariantFinding> {
  const before = run.memory.room;
  run.stepLog.push(step.description);
  const outcome = sendStep(run, step);
  moveSimulatedAlarm(run);
  const leaks = deliverMessages(run, outcome.room, [
    { seat: step.seat, message: outcome.reply },
    ...outcome.views,
  ]);
  return findOutcomeProblems(run, before, outcome, leaks);
}
