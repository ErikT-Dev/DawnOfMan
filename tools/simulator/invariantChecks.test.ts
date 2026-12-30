import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createMatch } from "../../src/rules/createMatch.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { ACCOUNT_ID_SCHEMA } from "../../src/shared/ACCOUNT_ID_SCHEMA.ts";
import { createRoomMatch } from "../../src/server/createRoomMatch.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import { saveNewMatch } from "../../src/server/saveNewMatch.ts";
import { startRoomMatch } from "../../src/server/startRoomMatch.ts";
import { viewMessageFor } from "../../src/server/viewMessageFor.ts";
import { HEX_KEY_SCHEMA } from "../../src/shared/HEX_KEY_SCHEMA.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import { sampleChatMessage } from "../../src/shared/testing/sampleChatMessage.ts";
import { createMemoryRoomStorage } from "./createMemoryRoomStorage.ts";
import { findLeaks } from "./findLeaks.ts";
import { findSaveProblems } from "./findSaveProblems.ts";
import { findStateProblems } from "./findStateProblems.ts";
import { findStepProblems } from "./findStepProblems.ts";
import { findViewProblems } from "./findViewProblems.ts";

const GIVEN_STATE = createStateFromGiven({
  hexes: [
    { at: "0,0", hex: 2 },
    { at: "1,0", hex: 12, faceDown: true },
  ],
  tribes: { 1: { units: [{ at: "0,0" }] }, 2: { units: [] } },
});

function roomOf(state: GameState): RoomMatch {
  return createRoomMatch(
    state,
    state.tribes.map(({ seat }) => ({
      seat,
      account: v.parse(ACCOUNT_ID_SCHEMA, `a${String(seat)}`),
    })),
  );
}

function idsOf(findings: ReadonlyArray<{ readonly id: string }>): ReadonlyArray<string> {
  return findings.map(({ id }) => id);
}

function heldViewsOf(room: RoomMatch): Map<Seat, PlayerView> {
  return new Map(
    room.players.map((player) => [player.seat, viewMessageFor(room.state, player, 0).view]),
  );
}

describe("the simulator's invariant checks", () => {
  it("find nothing wrong in a match as it starts", () => {
    const room = roomOf(createMatch(3, 1, 0).state);
    expect([
      ...findStateProblems(room.state),
      ...findViewProblems(room, heldViewsOf(room)),
      ...findStepProblems(room, room, false),
    ]).toEqual([]);
  });

  it("find two units on one hex, a unit on a face-down hex and a turn nobody holds", () => {
    const [first, second] = GIVEN_STATE.tribes;
    if (first === undefined || second === undefined) {
      throw new Error("the given state has two tribes");
    }
    const broken: GameState = {
      ...GIVEN_STATE,
      turn: 3,
      tribes: [
        first,
        {
          ...second,
          units: [
            { id: 1, kind: "Human", at: "0,0", movesUsed: 0, isTapped: false, isNew: false },
            { id: 2, kind: "Human", at: "1,0", movesUsed: 0, isTapped: false, isNew: false },
          ],
        },
      ],
    };
    expect(idsOf(findStateProblems(broken))).toEqual([
      "one-unit-per-hex",
      "units-on-face-up-hexes",
      "one-turn-at-a-time",
    ]);
  });

  it("find a time bank below empty and a time bank over 15 minutes", () => {
    const [first, second] = GIVEN_STATE.tribes;
    if (first === undefined || second === undefined) {
      throw new Error("the given state has two tribes");
    }
    const broken: GameState = {
      ...GIVEN_STATE,
      tribes: [
        { ...first, timeBankMs: -1 },
        { ...second, timeBankMs: 900_001 },
      ],
    };
    expect(findStateProblems(broken)).toEqual([
      { id: "time-bank-within-bounds", problem: "seat 1's time bank holds -1 ms" },
      { id: "time-bank-within-bounds", problem: "seat 2's time bank holds 900001 ms" },
    ]);
    expect(
      findStateProblems({
        ...GIVEN_STATE,
        tribes: [
          { ...first, timeBankMs: 0 },
          { ...second, timeBankMs: 900_000 },
        ],
      }),
    ).toEqual([]);
  });

  it("find a tribe over a unit limit, a lost exhaustion counter and a unit on the sea", () => {
    const overLimit = createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 4 },
        { at: "2,0", hex: 7 },
        { at: "3,0", hex: 10, exhaustedBy: 1 },
        { at: "4,0", hex: 81 },
      ],
      tribes: {
        1: {
          units: ["0,0", "1,0", "2,0", "3,0"].map((at) => ({ at: v.parse(HEX_KEY_SCHEMA, at) })),
          exhaustionCounters: 3,
        },
        2: { units: [{ at: "4,0" }] },
      },
    });
    expect(idsOf(findStateProblems(overLimit))).toEqual([
      "units-on-face-up-hexes",
      "unit-limits",
      "exhaustion-counters-conserved",
    ]);
  });

  it("find nothing wrong with a unit on the sea once its tribe may cross it", () => {
    const sailing = createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "4,0", hex: 81 },
      ],
      tribes: {
        1: { units: [{ at: "0,0" }] },
        2: { units: [{ at: "4,0" }], unlocked: ["crossing the sea"] },
      },
    });
    expect(findStateProblems(sailing)).toEqual([]);
  });

  it("find a unit off the map", () => {
    const offMap = createStateFromGiven({
      hexes: [{ at: "0,0", hex: 2 }],
      tribes: { 1: { units: [{ at: "9,9" }] }, 2: { units: [] } },
    });
    expect(idsOf(findStateProblems(offMap))).toEqual(["units-on-face-up-hexes"]);
  });

  it("find a face-down hex's number, land, the seed and another player's token in a message", () => {
    const room = roomOf(GIVEN_STATE);
    const hidden = {
      state: room.state,
      seat: 1 as const,
      seed: 77,
      otherTokens: ["token-of-seat-2"],
    };
    const playerOne = {
      seat: 1 as const,
      account: v.parse(ACCOUNT_ID_SCHEMA, "a1"),
      stateVersion: 1,
    };
    const allFaceUp = createStateFromGiven({
      hexes: [{ at: "1,0", hex: 12 }],
      tribes: { 1: { units: [] }, 2: { units: [] } },
    });
    const leaky = {
      ...viewMessageFor(room.state, playerOne, 0),
      seed: 77,
      note: "token-of-seat-2",
    };
    expect(findLeaks(viewMessageFor(room.state, playerOne, 0), hidden)).toEqual([]);
    expect(idsOf(findLeaks(viewMessageFor(allFaceUp, playerOne, 0), hidden))).toEqual([
      "views-hide-hidden-information",
    ]);
    expect(findLeaks(leaky, hidden)).toHaveLength(2);
    const chatHistory = { type: "chat_history", protocolVersion: 1, messages: [] } as const;
    const deckStart = room.state.decks.find((deck) => deck.length > 2)?.slice(0, 3) ?? [];
    expect(findLeaks({ ...chatHistory, muted: deckStart }, hidden)).toEqual([]);
    const sender = sampleChatMessage("token-of-seat-2");
    expect(findLeaks({ ...chatHistory, messages: [sender], muted: [] }, hidden)).toHaveLength(1);
  });

  it("find a view that lists the hexes in an order other than by place", () => {
    const room = roomOf(GIVEN_STATE);
    const hidden = { state: room.state, seat: 1 as const, seed: 77, otherTokens: [] };
    const message = viewMessageFor(
      room.state,
      {
        seat: 1,
        account: v.parse(ACCOUNT_ID_SCHEMA, "a1"),
        stateVersion: 1,
      },
      0,
    );
    const byNumberDescending = {
      ...message,
      view: { ...message.view, hexes: [...message.view.hexes].reverse() },
    };
    expect(findLeaks(message, hidden)).toEqual([]);
    expect(findLeaks(byNumberDescending, hidden)).toEqual([
      {
        id: "views-hide-hidden-information",
        problem: "a view message to seat 1 holds the hexes in an order other than by place",
      },
    ]);
  });

  it("find a lost or doubled discovery card, a short card row and a lost event card", () => {
    const state = createMatch(2, 1, 0).state;
    const [firstDeck = [], ...laterDecks] = state.decks;
    const [row1 = 0, row2 = 0] = state.cardRow;
    const broken: GameState = {
      ...state,
      cardRow: [row1, row2],
      discards: [row1],
      eventDeck: state.eventDeck.slice(1),
    };
    expect(idsOf(findStateProblems(broken))).toEqual([
      "discovery-cards-conserved",
      "card-row-valid",
      "event-cards-conserved",
    ]);
    const emptyDeck: GameState = {
      ...state,
      decks: [[], ...laterDecks],
      cardRow: [row1],
      discards: [row2, ...state.cardRow.slice(2), ...firstDeck],
    };
    expect(findStateProblems(emptyDeck)).toEqual([]);
  });

  it("find deck cards and a deck's order in a message", () => {
    const room = roomOf(createMatch(2, 1, 0).state);
    const hidden = { state: room.state, seat: 1 as const, seed: 1, otherTokens: [] };
    const message = viewMessageFor(
      room.state,
      room.players[0] ?? { seat: 1, account: v.parse(ACCOUNT_ID_SCHEMA, "a1"), stateVersion: 0 },
      0,
    );
    const deckCard = room.state.decks[1]?.[0] ?? 0;
    const showingDeckCard = { ...message, view: { ...message.view, discards: [deckCard] } };
    const showingOrder = { ...message, order: room.state.decks[2] };
    const showingEventOrder = { ...message, order: room.state.eventDeck };
    expect(findLeaks(message, hidden)).toEqual([]);
    expect(idsOf(findLeaks(showingDeckCard, hidden))).toEqual(["views-hide-hidden-information"]);
    expect(idsOf(findLeaks(showingOrder, hidden))).toEqual(["views-hide-hidden-information"]);
    expect(idsOf(findLeaks(showingEventOrder, hidden))).toEqual(["views-hide-hidden-information"]);
  });

  it("find a view that no longer matches the match", () => {
    const room = roomOf(createMatch(2, 1, 0).state);
    const views = heldViewsOf(room);
    const moved = { ...room, state: { ...room.state, round: 2 } };
    expect(idsOf(findViewProblems(moved, views))).toEqual([
      "views-show-open-information",
      "views-show-open-information",
    ]);
    expect(idsOf(findViewProblems(room, new Map()))).toEqual([
      "views-show-open-information",
      "views-show-open-information",
    ]);
  });

  it("find a rejected step that changed the match and a state version moved without a change", () => {
    const room = roomOf(createMatch(2, 1, 0).state);
    const changed = { ...room, state: { ...room.state, round: 2 } };
    const bumped = {
      ...room,
      players: room.players.map((player) => ({ ...player, stateVersion: 5 })),
    };
    expect(idsOf(findStepProblems(room, changed, false))).toEqual([
      "rejected-steps-change-nothing",
    ]);
    expect(idsOf(findStepProblems(room, bumped, true))).toEqual([
      "state-version-moves-only-when-seen",
      "state-version-moves-only-when-seen",
    ]);
  });

  it("find a face-up hex turned face down by a step", () => {
    const room = roomOf(GIVEN_STATE);
    const turnedDown = {
      ...room,
      state: { ...room.state, hexes: room.state.hexes.map((hex) => ({ ...hex, isFaceUp: false })) },
    };
    expect(idsOf(findStepProblems(room, turnedDown, true))).toEqual(["face-up-stays-face-up"]);
    expect(findStepProblems(turnedDown, room, true)).toEqual([]);
  });

  it("find a saved match that loads or replays into another state", () => {
    const storage = createMemoryRoomStorage();
    expect(
      idsOf(findSaveProblems(storage.sql, roomOf(createMatch(2, 1, 0).state), "dealt")),
    ).toEqual(["saved-state-loads"]);
    const accounts = ["a", "b"].map((name) => v.parse(ACCOUNT_ID_SCHEMA, name));
    const { setup, room } = startRoomMatch(accounts, 3, 0);
    const { state: game, players, dayActions } = room;
    saveNewMatch(storage.sql, 3, setup, { game, players, dayActions });
    expect(findSaveProblems(storage.sql, room, "dealt")).toEqual([]);
    const later = { ...room, state: { ...room.state, round: 4 } };
    expect(idsOf(findSaveProblems(storage.sql, later, "dealt"))).toEqual([
      "saved-state-loads",
      "replay-is-exact",
    ]);
    storage.close();
  });
});
