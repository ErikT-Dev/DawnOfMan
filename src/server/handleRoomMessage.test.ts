import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createMatch } from "../rules/createMatch";
import type { GameState } from "../rules/GameState";
import { hexNeighbours } from "../rules/hexNeighbours";
import { LANDS_NO_UNIT_ENTERS } from "../rules/LANDS_NO_UNIT_ENTERS";
import type { HexKey } from "../shared/HexKey";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { AccountId } from "../shared/AccountId";
import { createRoomMatch } from "./createRoomMatch";
import { handleRoomMessage } from "./handleRoomMessage";
import { makeDueTimeOuts } from "./makeDueTimeOuts";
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

const START = createMatch(2, 1, 0).state;
const DAY_MS = 86_400_000;
const FIRST_TURN_DEADLINE = 300_000;
const MOVE_FROM = START.tribes[0]?.units[0]?.at ?? "0,0";
const MOVE_TO = hexNeighbours(MOVE_FROM).find((at) =>
  START.hexes.some((hex) => hex.at === at && !LANDS_NO_UNIT_ENTERS.includes(hex.land)),
);

function withMoveTargetFaceUp(state: GameState, to: HexKey | undefined): GameState {
  return {
    ...state,
    hexes: state.hexes.map((hex) => (hex.at === to ? { ...hex, isFaceUp: true } : hex)),
  };
}

function newRoom(): RoomMatch {
  return createRoomMatch(withMoveTargetFaceUp(START, MOVE_TO), [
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
    0,
  );
}

function firstMove(): Readonly<Record<string, unknown>> {
  return { type: "move", from: MOVE_FROM, to: MOVE_TO };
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

  it("refuses a chat message that reaches the match as an unknown action", () => {
    const outcome = send(newRoom(), {
      type: "send_chat",
      token: "ann-token",
      text: "hello",
      actionId: "c1",
    });
    expect(outcome.reply).toMatchObject({
      type: "rejected",
      actionId: "c1",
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
    expect(outcome.accepted).toEqual({
      actionId: "a1",
      action: { type: "end_turn", by: 1, receivedAt: 0 },
    });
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
  it("refuses a message at the turn's deadline as out of time before checking its state version", () => {
    const room = newRoom();
    const outcome = handleRoomMessage(
      room,
      JSON.stringify({
        protocolVersion: PROTOCOL_VERSION,
        token: "ann-token",
        actionId: "late",
        stateVersion: 0,
        ...firstMove(),
      }),
      accountOf,
      FIRST_TURN_DEADLINE,
    );
    expect(outcome.reply).toEqual({
      type: "rejected",
      protocolVersion: PROTOCOL_VERSION,
      actionId: "late",
      reason: "out_of_time",
    });
    expect(outcome.room.state).toEqual(room.state);
  });

  it("changes the order in another player's turn, for that player only, without touching a clock", () => {
    const room = newRoom();
    const change = { type: "change_order", token: "bob-token", stateVersion: 1, order: [2, 1] };
    const outcome = send(room, { ...change, actionId: "a1" });
    expect(outcome.reply).toMatchObject({ type: "accepted", actionId: "a1" });
    expect(
      outcome.views.map(({ seat, message }) => [seat, message.view.own.pieces.map(({ id }) => id)]),
    ).toEqual([[2, [2, 1]]]);
    expect(outcome.room.players.map(({ stateVersion }) => stateVersion)).toEqual([1, 2]);
    expect(outcome.room.state.turnClock).toEqual(room.state.turnClock);
    expect(outcome.room.dayActions.actions).toEqual({ bob: 1 });

    const again = send(outcome.room, { ...change, actionId: "a1" });
    expect([again.reply.type, again.accepted, again.room]).toEqual([
      "accepted",
      null,
      outcome.room,
    ]);
  });

  it("refuses an order that names pieces wrongly, is stale or comes from nobody in the room", () => {
    const room = newRoom();
    const change = { type: "change_order", token: "bob-token", stateVersion: 1, order: [2, 1] };
    const attempts = [
      { order: [1] },
      { order: [1, 1] },
      { order: [2, 1, 1] },
      { order: [1, 3] },
      { order: [] },
      { stateVersion: 0 },
      { token: "forged-token" },
      { token: "cid-token" },
      { protocolVersion: PROTOCOL_VERSION - 1 },
    ];
    const outcomes = attempts.map((attempt, index) =>
      send(room, { ...change, ...attempt, actionId: `a${String(index)}` }),
    );
    expect(
      outcomes.map(({ reply }) => (reply.type === "rejected" ? reply.reason : reply.type)),
    ).toEqual([
      "invalid_choice",
      "invalid_choice",
      "invalid_choice",
      "invalid_choice",
      "invalid_choice",
      "stale_state",
      "invalid_token",
      "not_in_room",
      "wrong_protocol_version",
    ]);
    expect(outcomes.every((outcome) => outcome.room.state === room.state)).toBe(true);
  });

  it("changes the order also for a player whose own turn ran out of time", () => {
    const [timeOut] = makeDueTimeOuts(newRoom(), FIRST_TURN_DEADLINE);
    if (timeOut === undefined) {
      throw new Error("the first turn has run out");
    }
    const message = {
      protocolVersion: PROTOCOL_VERSION,
      token: "ann-token",
      stateVersion: timeOut.room.players[0]?.stateVersion,
    };
    const replies = [{ type: "end_turn" }, { type: "change_order", order: [2, 1] }].map(
      (intent) => {
        const raw = JSON.stringify({ ...message, ...intent, actionId: intent.type });
        return handleRoomMessage(timeOut.room, raw, accountOf, FIRST_TURN_DEADLINE + 1).reply;
      },
    );
    expect(replies).toMatchObject([
      { type: "rejected", reason: "out_of_time" },
      { type: "accepted" },
    ]);
  });

  it("stamps an accepted action and the views it sends with the time the message arrived", () => {
    const outcome = handleRoomMessage(
      newRoom(),
      JSON.stringify({
        protocolVersion: PROTOCOL_VERSION,
        token: "ann-token",
        actionId: "a1",
        stateVersion: 1,
        type: "end_turn",
      }),
      accountOf,
      FIRST_TURN_DEADLINE - 1,
    );
    expect(outcome.accepted?.action.receivedAt).toBe(FIRST_TURN_DEADLINE - 1);
    expect(outcome.views.map(({ message }) => message.serverTime)).toEqual([
      FIRST_TURN_DEADLINE - 1,
      FIRST_TURN_DEADLINE - 1,
    ]);
  });

  it("counts a player's accepted actions of the day, but not one sent again", () => {
    const endTurn = { type: "end_turn", token: "ann-token", actionId: "a1", stateVersion: 1 };
    const once = send(newRoom(), endTurn).room;
    const again = send(once, endTurn).room;
    const refused = send(again, { ...endTurn, actionId: "a2", stateVersion: 2 }).room;
    expect(refused.dayActions).toEqual({ dayEndsAt: DAY_MS, actions: { ann: 1 } });
  });

  it("refuses an action at the limit of the day, until the day is over", () => {
    const move = { ...firstMove(), token: "ann-token", actionId: "a1", stateVersion: 1 };
    const atLimit = { dayEndsAt: DAY_MS, actions: { ann: 2000 } };
    const outcome = send({ ...newRoom(), dayActions: atLimit }, move);
    expect(outcome.reply).toMatchObject({ type: "rejected", reason: "daily_limit_reached" });
    expect(outcome.room).toMatchObject({ dayActions: atLimit, actionLog: [] });

    const yesterday = { ...atLimit, dayEndsAt: 0 };
    const nextDay = send({ ...newRoom(), dayActions: yesterday }, move);
    expect(nextDay.reply).toMatchObject({ type: "accepted" });
    expect(nextDay.room.dayActions.actions).toEqual({ ann: 1 });
  });
});
