import * as v from "valibot";
import { apply } from "../rules/apply";
import { clockViewOf } from "../rules/clockViewOf";
import type { GameState } from "../rules/GameState";
import type { TimeOutAction } from "../rules/TimeOutAction";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import { SERVER_ACTION_ID_PREFIX } from "../shared/SERVER_ACTION_ID_PREFIX";
import type { ClockView } from "../shared/ClockView";
import { acceptAction } from "./acceptAction";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

function timeOutIdOf(state: GameState, clock: ClockView): string {
  const timeOut =
    clock.kind === "turn"
      ? `time-out-${String(state.round)}-${String(clock.seat)}`
      : `choice-time-out-${String(clock.deadline)}-${String(clock.seat)}`;
  return `${SERVER_ACTION_ID_PREFIX}${timeOut}`;
}

function nextDueTimeOut(room: RoomMatch, now: number): RoomMessageOutcome | null {
  const { state } = room;
  const clock = clockViewOf(state);
  if (clock === null || clock.deadline > now) {
    return null;
  }
  const action: TimeOutAction = { type: "time_out", by: clock.seat, receivedAt: now };
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`a due time-out was refused: ${result.error}`);
  }
  const actionId = v.parse(ACTION_ID_SCHEMA, timeOutIdOf(state, clock));
  return acceptAction(room, { actionId, action }, result.value);
}

export function makeDueTimeOuts(
  room: RoomMatch,
  now: number,
  atMost = Number.POSITIVE_INFINITY,
): ReadonlyArray<RoomMessageOutcome> {
  let made: ReadonlyArray<RoomMessageOutcome> = [];
  let next = nextDueTimeOut(room, now);
  while (next !== null && made.length < atMost) {
    made = [...made, next];
    next = nextDueTimeOut(next.room, now);
  }
  return made;
}
