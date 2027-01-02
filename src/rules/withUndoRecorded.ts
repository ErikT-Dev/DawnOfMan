import { EMPTY_UNDO_RECORD } from "./EMPTY_UNDO_RECORD";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import { hasTurnPassed } from "./hasTurnPassed";
import { isSameInSave } from "./isSameInSave";
import type { UndoRecord } from "./UndoRecord";
import type { UndoStep } from "./UndoStep";
import { undoStopReasonOf } from "./undoStopReasonOf";
import { turnTribeOf } from "./turnTribeOf";

function undoStepOf(before: GameState, after: GameState): UndoStep {
  return {
    tribe: turnTribeOf(before),
    hexes: before.hexes.filter((hex, index) => !isSameInSave(hex, after.hexes[index])),
  };
}

function joinedSteps(first: UndoStep, next: UndoStep): UndoStep {
  const places = first.hexes.map(({ at }) => at);
  return {
    tribe: first.tribe,
    hexes: [...first.hexes, ...next.hexes.filter(({ at }) => !places.includes(at))],
  };
}

function recordAfterLeaving(record: UndoRecord): UndoRecord {
  return record.steps.length === 0 && record.stopReason === null
    ? record
    : { ...record, steps: [], stopReason: "undo_other_player" };
}

function recordAfterAction(
  before: GameState,
  after: GameState,
  type: GameAction["type"],
): UndoRecord {
  const record = before.undoRecord;
  const isLastActionGoingOn = before.waitingChoice !== null || before.scouting !== null;
  const lastStep = isLastActionGoingOn ? record.steps.at(-1) : undefined;
  if (isLastActionGoingOn && lastStep === undefined) {
    return record;
  }
  const stopReason = undoStopReasonOf(before, after, type);
  if (stopReason !== null) {
    return { ...record, steps: [], stopReason };
  }
  const step = undoStepOf(before, after);
  const steps =
    lastStep === undefined
      ? [...record.steps, step]
      : [...record.steps.slice(0, -1), joinedSteps(lastStep, step)];
  return { ...record, steps };
}

export function withUndoRecorded(
  before: GameState,
  after: GameState,
  type: GameAction["type"],
): GameState {
  if (after.winners !== null || hasTurnPassed(before, after)) {
    return { ...after, undoRecord: EMPTY_UNDO_RECORD };
  }
  const undoRecord =
    type === "leave_match"
      ? recordAfterLeaving(before.undoRecord)
      : recordAfterAction(before, after, type);
  return { ...after, undoRecord };
}
