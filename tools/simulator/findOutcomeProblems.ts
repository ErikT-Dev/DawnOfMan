import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { RoomMessageOutcome } from "../../src/server/RoomMessageOutcome.ts";
import { findOutOfSightAnswers } from "./findOutOfSightAnswers.ts";
import { findPaymentProblems } from "./findPaymentProblems.ts";
import { findShownPriceProblems } from "./findShownPriceProblems.ts";
import { findStateProblems } from "./findStateProblems.ts";
import { findStepProblems } from "./findStepProblems.ts";
import { findStepSaveProblems } from "./findStepSaveProblems.ts";
import { findViewProblems } from "./findViewProblems.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import type { SimulationRun } from "./SimulationRun.ts";

function checkStepSave(run: SimulationRun, room: RoomMatch): ReadonlyArray<InvariantFinding> {
  const { findings, replay } = findStepSaveProblems(run.storage.sql, room, run.replay);
  run.replay = replay;
  return findings;
}

export function findOutcomeProblems(
  run: SimulationRun,
  before: RoomMatch,
  outcome: RoomMessageOutcome,
  leaks: ReadonlyArray<InvariantFinding>,
): ReadonlyArray<InvariantFinding> {
  if (!run.options.shouldCheckInvariants) {
    return [];
  }
  return [
    ...leaks,
    ...findStateProblems(outcome.room.state),
    ...findOutOfSightAnswers(outcome.room.state, run.now, run.stepLog.length),
    ...findStepProblems(before, outcome.room, outcome.accepted !== null),
    ...findViewProblems(outcome.room, run.heldViews),
    ...(outcome.accepted === null
      ? []
      : [
          ...findPaymentProblems(before.state, outcome.room.state, outcome.accepted.action),
          ...findShownPriceProblems(before.state, outcome.room.state, outcome.accepted.action),
          ...checkStepSave(run, outcome.room),
        ]),
  ];
}
