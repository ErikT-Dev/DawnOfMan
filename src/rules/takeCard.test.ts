import { describe, expect, it } from "vitest";
import type { GameAction } from "./GameAction";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenMatch } from "./GivenMatch";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";

function stateWith(first: GivenTribe, match: GivenMatch = {}): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "5,0", hex: 20 },
    ],
    tribes: {
      1: { units: [{ at: "0,0" }], ...first },
      2: { units: [{ at: "5,0" }], cards: [{ card: 5, discovered: [], mastered: [], chosen: {} }] },
    },
    cardRow: [1, 2, 3],
    ...match,
  });
}

function tribeAfter(state: GameState, action: GameAction): Tribe | undefined {
  const applied = apply(state, action);
  return applied.ok ? applied.value.tribes.find((tribe) => tribe.seat === action.by) : undefined;
}

const RECEIVING_OPPORTUNITY = { card: 114, discovered: ["Meteoric Iron"], mastered: [], chosen: {} };
const FULL_POOL = { Production: 6 };
const HELD_6 = { card: 6, discovered: [], mastered: [], chosen: {} };
const HELD_7 = { card: 7, discovered: [], mastered: [], chosen: {} };
const HELD_8 = { card: 8, discovered: [], mastered: [], chosen: {} };

describe("taking and stealing discovery cards", () => {
  it("refuses to steal a card of the player's own", () => {
    const state = stateWith({ influence: 3, cards: [{ card: 4, discovered: [], mastered: [], chosen: {} }] });
    expect(apply(state, { type: "steal_card", by: 1, receivedAt: 0, card: 4 })).toEqual({
      ok: false,
      error: "card_not_available",
    });
  });

  it("refuses to steal a card no tribe holds", () => {
    expect(apply(stateWith({ influence: 3 }), { type: "steal_card", by: 1, receivedAt: 0, card: 6 })).toEqual({
      ok: false,
      error: "card_not_available",
    });
  });

  it("keeps the cards left in the row when the age 6 deck is empty", () => {
    const state = stateWith({}, { cardRow: [145, 146], decks: { "6": [] }, cardsTaken: 0 });
    const taken = apply({ ...state, deckInPlay: 6 }, { type: "take_card", by: 1, receivedAt: 0, card: 145 });
    const row = taken.ok ? { row: taken.value.cardRow, deck: taken.value.deckInPlay } : undefined;
    expect(row).toEqual({ row: [146], deck: 6 });
  });

  it("gives up a resource to make room for a gain from receiving a card", () => {
    const state = stateWith({ cards: [RECEIVING_OPPORTUNITY], resources: FULL_POOL });
    const tribe = tribeAfter(state, { type: "take_card", by: 1, receivedAt: 0, card: 1, makeRoom: "Production" });
    expect(tribe?.resources).toMatchObject({ Production: 5, Opportunity: 1 });
  });

  it("loses a gain from receiving a card when the pool is full and no room is made", () => {
    const state = stateWith({ cards: [RECEIVING_OPPORTUNITY], resources: FULL_POOL });
    const tribe = tribeAfter(state, { type: "take_card", by: 1, receivedAt: 0, card: 1 });
    expect({ resources: tribe?.resources, cards: tribe?.cards.length }).toMatchObject({
      resources: { Production: 6, Opportunity: 0 },
      cards: 2,
    });
  });

  it("refuses to make room with a resource the tribe does not hold", () => {
    const state = stateWith({ cards: [RECEIVING_OPPORTUNITY], resources: FULL_POOL });
    expect(apply(state, { type: "take_card", by: 1, receivedAt: 0, card: 1, makeRoom: "Skill" })).toEqual({
      ok: false,
      error: "pool_full",
    });
  });

  it("steals a card nobody has discovered a tech of for 3 Influence", () => {
    const stolen = apply(stateWith({ influence: 4 }), { type: "steal_card", by: 1, receivedAt: 0, card: 5 });
    const holdings = stolen.ok
      ? stolen.value.tribes.map(({ seat, influence, cards }) => ({
          seat,
          influence,
          cards: cards.map(({ card }) => card),
        }))
      : stolen.error;
    expect(holdings).toEqual([
      { seat: 1, influence: 1, cards: [5] },
      { seat: 2, influence: 1, cards: [] },
    ]);
  });

  it("adds the owner's unspent Influence to the cost of stealing", () => {
    const state = stateWith({ influence: 3 });
    const withUnspent = {
      ...state,
      tribes: state.tribes.map((tribe) => (tribe.seat === 2 ? { ...tribe, unspentInfluence: 1 } : tribe)),
    };
    expect(apply(withUnspent, { type: "steal_card", by: 1, receivedAt: 0, card: 5 })).toEqual({ ok: false, error: "cannot_pay" });
  });

  it("refuses to steal a card into full holding places", () => {
    const state = stateWith({ influence: 3, cards: [HELD_6, HELD_7, HELD_8] });
    expect(apply(state, { type: "steal_card", by: 1, receivedAt: 0, card: 5 })).toEqual({
      ok: false,
      error: "holding_places_full",
    });
  });

  it("refuses to take a card into full holding places", () => {
    const state = stateWith({ cards: [HELD_6, HELD_7, HELD_8] });
    expect(apply(state, { type: "take_card", by: 1, receivedAt: 0, card: 1 })).toEqual({
      ok: false,
      error: "holding_places_full",
    });
  });

  it("refuses to take a card without the Influence to pay for it", () => {
    expect(apply(stateWith({ influence: 0 }), { type: "take_card", by: 1, receivedAt: 0, card: 1 })).toEqual({
      ok: false,
      error: "cannot_pay",
    });
  });
});
