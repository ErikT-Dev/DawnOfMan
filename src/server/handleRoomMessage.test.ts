import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createMatch } from "../rules/createMatch";
import { PLACEHOLDER_START_HEXES } from "../rules/PLACEHOLDER_START_HEXES";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { AccountId } from "./AccountId";
import { createRoomMatch } from "./createRoomMatch";
import { handleRoomMessage } from "./handleRoomMessage";
import type { RoomMatch } from "./RoomMatch";

const ACCOUNT_ID_SCHEMA = v.pipe(v.string(), v.brand("AccountId"));
const ANN = v.parse(ACCOUNT_ID_SCHEMA, "ann");
const BOB = v.parse(ACCOUNT_ID_SCHEMA, "bob");
const CID = v.parse(ACCOUNT_ID_SCHEMA, "cid");
const TOKENS: Readonly<Record<string, AccountId>> = {
  "ann-token": ANN,
  "bob-token": BOB,
  "cid-token": CID,
};

function accountOf(token: string): AccountId | null {
  return TOKENS[token] ?? null;
}

function newRoom(): RoomMatch {
  return createRoomMatch(createMatch(2, 1).state, [
    { seat: 1, account: ANN },
    { seat: 2, account: BOB },
  ]);
}

function send(
  room: RoomMatch,
  message: Readonly<Record<string, unknown>>,
): ReturnType<typeof handleRoomMessage> {
  return handleRoomMessage(
    room,
    JSON.stringify({ protocolVersion: PROTOCOL_VERSION, ...message }),
    accountOf,
  );
}

function firstMove(): Readonly<Record<string, unknown>> {
  const [from] = PLACEHOLDER_START_HEXES[1];
  const [q, r] = from.split(",").map(Number);
  return { type: "move", from, to: `${String((q ?? 0) + 1)},${String(r ?? 0)}` };
}

describe("handleRoomMessage", () => {
  it("refuses a message from an account that is not in the room", () => {
    const room = newRoom();
    const outcome = send(room, {
      type: "end_turn",
      token: "cid-token",
      actionId: "a1",
      stateVersion: 1,
    });
    expect(outcome.reply).toEqual({
      type: "rejected",
      protocolVersion: PROTOCOL_VERSION,
      actionId: "a1",
      reason: "not_in_room",
    });
    expect(outcome.room).toBe(room);
  });

  it("refuses chat from a player in the room as an unknown action until chat exists", () => {
    const outcome = send(newRoom(), { type: "send_chat", token: "ann-token", text: "hello" });
    expect(outcome.reply).toMatchObject({
      type: "rejected",
      actionId: null,
      reason: "unknown_action",
    });
  });

  it("answers a resync with the player's current view", () => {
    const outcome = send(newRoom(), { type: "resync", token: "bob-token" });
    expect(outcome.reply).toMatchObject({
      type: "view",
      view: { seat: 2, stateVersion: 1, turn: 1 },
    });
    expect(outcome.views).toEqual([]);
  });

  it("accepts an action, logs it and sends every player who sees it a newer view", () => {
    const outcome = send(newRoom(), {
      type: "end_turn",
      token: "ann-token",
      actionId: "a1",
      stateVersion: 1,
    });
    expect(outcome.reply).toEqual({
      type: "accepted",
      protocolVersion: PROTOCOL_VERSION,
      actionId: "a1",
    });
    expect(outcome.accepted).toEqual({ actionId: "a1", action: { type: "end_turn", by: 1 } });
    expect(outcome.room.actionLog).toHaveLength(1);
    expect(
      outcome.views.map(({ seat, message }) => [
        seat,
        message.view.stateVersion,
        message.view.turn,
      ]),
    ).toEqual([
      [1, 2, 2],
      [2, 2, 2],
    ]);
  });

  it("gives the same action id of another player its own result", () => {
    const afterAnn = send(newRoom(), {
      ...firstMove(),
      token: "ann-token",
      actionId: "a1",
      stateVersion: 1,
    });
    expect(afterAnn.reply.type).toBe("accepted");
    const outcome = send(afterAnn.room, {
      type: "end_turn",
      token: "bob-token",
      actionId: "a1",
      stateVersion: 2,
    });
    expect(outcome.reply).toMatchObject({
      type: "rejected",
      actionId: "a1",
      reason: "not_your_turn",
    });
  });
});
