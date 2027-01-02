import type { GameState } from "../../src/rules/GameState.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { RoomMessageOutcome } from "../../src/server/RoomMessageOutcome.ts";
import { findForecastProblems } from "./findForecastProblems.ts";
import { findOfferedActionProblems } from "./findOfferedActionProblems.ts";
import { findOutOfSightAnswers } from "./findOutOfSightAnswers.ts";
import { findPaymentProblems } from "./findPaymentProblems.ts";
import { findShownPriceProblems } from "./findShownPriceProblems.ts";
import { findShownOrderProblems } from "./findShownOrderProblems.ts";
import { findStateProblems } from "./findStateProblems.ts";
import { findStepProblems } from "./findStepProblems.ts";
import { findStepSaveProblems } from "./findStepSaveProblems.ts";
import { findUndoOfferProblems } from "./findUndoOfferProblems.ts";
import { findUndoProblems } from "./findUndoProblems.ts";
import { findViewProblems } from "./findViewProblems.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import type { SimulationRun } from "./SimulationRun.ts";

function checkStepSave(run: SimulationRun, room: RoomMatch): ReadonlyArray<InvariantFinding> {
  const { findings, replay } = findStepSaveProblems(run.storage.sql, room, run.replay);
  run.replay = replay;
  return findings;
}

function checkOffers(run: SimulationRun, state: GameState): ReadonlyArray<InvariantFinding> {
  return [...run.heldViews.values()].flatMap((view) => [
    ...findOfferedActionProblems(state, view, run.now),
    ...findUndoOfferProblems(state, view, run.now),
  ]);
}

function checkUndo(
  run: SimulationRun,
  before: RoomMatch,
  { accepted, room }: RoomMessageOutcome,
): ReadonlyArray<InvariantFinding> {
  return accepted?.action.type === "undo"
    ? findUndoProblems(run.lastTakenBack, before.state, room.state)
    : [];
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
    ...findStepProblems(before, outcome.room, outcome.accepted?.action.type ?? null),
    ...findViewProblems(outcome.room, run.heldViews),
    ...findShownOrderProblems(outcome.room.state, run.heldViews),
    ...(outcome.room.state === before.state ? [] : checkOffers(run, outcome.room.state)),
    ...(outcome.accepted === null
      ? []
      : [
          ...findForecastProblems(before.state, outcome.room.state, outcome.accepted.action),
          ...findPaymentProblems(before.state, outcome.room.state, outcome.accepted.action),
          ...findShownPriceProblems(before.state, outcome.room.state, outcome.accepted.action),
          ...checkUndo(run, before, outcome),
          ...checkStepSave(run, outcome.room),
        ]),
  ];
}
