import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createMatch } from "../rules/createMatch";
import { createSeededRng } from "../rules/createSeededRng";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { createRoomMatch } from "./createRoomMatch";
import { makeBotActions } from "./makeBotActions";
import type { RoomMatch } from "./RoomMatch";

const STARTED_AT = 1_000;
const NOW = 2_000;
const MANY = 200;

function roomOf(first: string, second: string): RoomMatch {
  return createRoomMatch(createMatch(2, 1, STARTED_AT).state, [
    { seat: 1, account: v.parse(ACCOUNT_ID_SCHEMA, first) },
    { seat: 2, account: v.parse(ACCOUNT_ID_SCHEMA, second) },
  ]);
}

function actionsIn(
  room: RoomMatch,
  atMost: number,
): ReadonlyArray<{ readonly id: string | undefined; readonly by: number | undefined }> {
  return makeBotActions(room, { now: NOW, random: createSeededRng(1) }, atMost).map(
    ({ accepted }) => ({ id: accepted?.actionId, by: accepted?.action.by }),
  );
}

describe("makeBotActions", () => {
  it("plays a bot's whole turn and stops at the turn of a person", () => {
    const made = actionsIn(roomOf("bot-1", "ann"), MANY);
    expect(made.length).toBeGreaterThan(0);
    expect(made.length).toBeLessThan(MANY);
    expect(new Set(made.map(({ by }) => by))).toEqual(new Set([1]));
    expect(new Set(made.map(({ id }) => id)).size).toBe(made.length);
    expect(made[0]?.id).toBe("server:bot-1-1");
  });

  it("makes nothing in the turn of a person", () => {
    expect(actionsIn(roomOf("ann", "bot-1"), MANY)).toEqual([]);
  });

  it("makes no more actions than asked for", () => {
    expect(actionsIn(roomOf("bot-1", "bot-2"), 3)).toHaveLength(3);
  });

  it("answers a choice that waits for a bot in the turn of a person", () => {
    const room = roomOf("ann", "bot-1");
    const choosing: RoomMatch = {
      ...room,
      state: {
        ...room.state,
        waitingChoice: { kind: "lose_unit", by: 2 },
        choiceClockStartedAt: STARTED_AT,
      },
    };
    expect(actionsIn(choosing, MANY)).toEqual([{ id: "server:bot-2-1", by: 2 }]);
  });
});
