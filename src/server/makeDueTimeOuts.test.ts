import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createMatch } from "../rules/createMatch";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { createRoomMatch } from "./createRoomMatch";
import { makeDueTimeOuts } from "./makeDueTimeOuts";
import type { RoomMatch } from "./RoomMatch";

const STARTED_AT = 1_000;
const FIRST_TURN_MS = 300_000;

function newRoom(): RoomMatch {
  return createRoomMatch(createMatch(2, 1, STARTED_AT).state, [
    { seat: 1, account: v.parse(ACCOUNT_ID_SCHEMA, "ann") },
    { seat: 2, account: v.parse(ACCOUNT_ID_SCHEMA, "bob") },
  ]);
}

describe("makeDueTimeOuts", () => {
  it("makes no time-out before the turn's deadline", () => {
    expect(makeDueTimeOuts(newRoom(), STARTED_AT + FIRST_TURN_MS - 1)).toEqual([]);
  });

  it("ends the turn at its deadline and logs a time-out with a server action id", () => {
    const now = STARTED_AT + FIRST_TURN_MS;
    const [timeOut, ...others] = makeDueTimeOuts(newRoom(), now);
    expect(others).toEqual([]);
    expect(timeOut?.accepted).toEqual({
      actionId: "time-out-1-1",
      action: { type: "time_out", by: 1, receivedAt: now },
    });
    expect(timeOut?.room.state.turn).toBe(2);
    expect(timeOut?.room.actionLog).toHaveLength(1);
    expect(timeOut?.views.map(({ seat, message }) => [seat, message.serverTime])).toEqual([
      [1, now],
      [2, now],
    ]);
  });

  it("makes every time-out already due in order, each next turn starting at the last deadline", () => {
    const timeOuts = makeDueTimeOuts(newRoom(), STARTED_AT + 2 * FIRST_TURN_MS);
    expect(timeOuts.map(({ accepted }) => accepted?.actionId)).toEqual([
      "time-out-1-1",
      "time-out-1-2",
    ]);
    const last = timeOuts.at(-1)?.room.state;
    expect([last?.round, last?.turn, last?.turnClock.runningSince]).toEqual([
      2,
      1,
      STARTED_AT + 2 * FIRST_TURN_MS,
    ]);
  });
});
