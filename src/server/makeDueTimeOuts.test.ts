import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createMatch } from "../rules/createMatch";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { createRoomMatch } from "./createRoomMatch";
import { makeDueTimeOuts } from "./makeDueTimeOuts";
import type { RoomMatch } from "./RoomMatch";

const STARTED_AT = 1_000;
const FIRST_TURN_MS = 300_000;
const CHOICE_MS = 30_000;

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
      actionId: "server:time-out-1-1",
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
      "server:time-out-1-1",
      "server:time-out-1-2",
    ]);
    const last = timeOuts.at(-1)?.room.state;
    expect([last?.round, last?.turn, last?.turnClock.runningSince]).toEqual([
      2,
      1,
      STARTED_AT + 2 * FIRST_TURN_MS,
    ]);
  });

  it("makes thousands of time-outs that are due at once", { timeout: 30_000 }, () => {
    const room = newRoom();
    const fastRoom = { ...room, state: { ...room.state, clockScale: 0.001 } };
    const timeOuts = makeDueTimeOuts(fastRoom, STARTED_AT + 600_000);
    expect(timeOuts.length).toBeGreaterThan(5_000);
    expect(timeOuts.at(-1)?.room.actionLog).toHaveLength(timeOuts.length);
    expect(makeDueTimeOuts(timeOuts.at(-1)?.room ?? fastRoom, STARTED_AT + 600_000)).toEqual([]);
  });

  it("makes no more time-outs at once than asked and goes on from there the next time", () => {
    const now = STARTED_AT + 20 * FIRST_TURN_MS;
    const all = makeDueTimeOuts(newRoom(), now);
    const first = makeDueTimeOuts(newRoom(), now, 3);
    const rest = makeDueTimeOuts(first.at(-1)?.room ?? newRoom(), now);
    expect(first).toHaveLength(3);
    expect([...first, ...rest]).toEqual(all);
  });

  it("makes a choice at random at its deadline and logs it with a server action id of its own", () => {
    const room = newRoom();
    const choiceWaiting = {
      ...room,
      state: {
        ...room.state,
        waitingChoice: { kind: "lose_unit", by: 2 } as const,
        choiceClockStartedAt: STARTED_AT,
        turnClock: { usedMs: 0, runningSince: null },
      },
    };
    const now = STARTED_AT + CHOICE_MS;
    const [timeOut, ...others] = makeDueTimeOuts(choiceWaiting, now);
    expect(others).toEqual([]);
    expect(timeOut?.accepted).toEqual({
      actionId: `server:choice-time-out-${String(now)}-2`,
      action: { type: "time_out", by: 2, receivedAt: now },
    });
    expect(timeOut?.room.state.waitingChoice).toBeNull();
    expect(timeOut?.room.state.turnClock.runningSince).toBe(now);
  });
});
