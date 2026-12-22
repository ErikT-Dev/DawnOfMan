import * as v from "valibot";
import { apply } from "../rules/apply";
import type { TimeOutAction } from "../rules/TimeOutAction";
import { turnDeadlineOf } from "../rules/turnDeadlineOf";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import { acceptAction } from "./acceptAction";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

function nextDueTimeOut(room: RoomMatch, now: number): RoomMessageOutcome | null {
  const { state } = room;
  const deadline = turnDeadlineOf(state);
  if (state.winners !== null || deadline === null || deadline > now) {
    return null;
  }
  const action: TimeOutAction = { type: "time_out", by: state.turn, receivedAt: now };
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`a due time-out was refused: ${result.error}`);
  }
  const actionId = v.parse(
    ACTION_ID_SCHEMA,
    `time-out-${String(state.round)}-${String(state.turn)}`,
  );
  return acceptAction(room, { actionId, action }, result.value);
}

export function makeDueTimeOuts(room: RoomMatch, now: number): ReadonlyArray<RoomMessageOutcome> {
  const next = nextDueTimeOut(room, now);
  return next === null ? [] : [next, ...makeDueTimeOuts(next.room, now)];
}
