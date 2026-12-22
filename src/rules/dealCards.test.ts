import { describe, expect, it } from "vitest";
import { EVENT_CARDS } from "../shared/EVENT_CARDS";
import { createMatch } from "./createMatch";
import { DISCOVERY_DECKS } from "../shared/DISCOVERY_DECKS";

const SEEDS = Array.from({ length: 20 }, (entry, index) => index + 1);

function sortedText(cards: ReadonlyArray<number | string>): string {
  return JSON.stringify([...cards].sort());
}

describe("the decks and events of a new match", () => {
  it("splits the discovery cards into one deck per age with the age 0 deck in play and its top 3 in the card row", () => {
    const state = createMatch(2, 11, 0).state;
    expect(state.deckInPlay).toBe(0);
    expect(state.cardsTaken).toBe(0);
    expect(state.discards).toEqual([]);
    expect(state.cardRow).toHaveLength(3);
    expect(state.decks.map((deck) => deck.length)).toEqual([18, 22, 22, 22, 22, 22, 21]);
    DISCOVERY_DECKS.forEach((cards, age) => {
      const inPlay = age === 0 ? [...state.cardRow, ...(state.decks[age] ?? [])] : state.decks[age];
      expect(sortedText(inPlay ?? [])).toBe(sortedText(cards.map(({ card }) => card)));
    });
  });

  it("shuffles each deck on its own so every order changes with the seed", () => {
    const orders = SEEDS.map((seed) => createMatch(2, seed, 0).state);
    for (let age = 0; age < DISCOVERY_DECKS.length; age += 1) {
      expect(new Set(orders.map((state) => JSON.stringify(state.decks[age]))).size).toBe(SEEDS.length);
    }
    expect(new Set(orders.map((state) => JSON.stringify(state.cardRow))).size).toBeGreaterThan(1);
  });

  it("puts 3 event cards face up in the spots and 21 in the event deck in an order that changes with the seed", () => {
    const states = SEEDS.map((seed) => createMatch(3, seed, 0).state);
    for (const state of states) {
      expect(state.events).toHaveLength(3);
      expect(state.eventDeck).toHaveLength(21);
      expect(sortedText([...state.events, ...state.eventDeck])).toBe(sortedText(EVENT_CARDS));
    }
    expect(new Set(states.map((state) => JSON.stringify(state.eventDeck))).size).toBe(SEEDS.length);
    expect(new Set(states.map((state) => JSON.stringify(state.events))).size).toBeGreaterThan(1);
  });

  it("deals the same decks and events again from the same seed", () => {
    const { decks, cardRow, events, eventDeck } = createMatch(4, 5, 0).state;
    const again = createMatch(4, 5, 0).state;
    expect([again.decks, again.cardRow, again.events, again.eventDeck]).toEqual([
      decks,
      cardRow,
      events,
      eventDeck,
    ]);
  });
});
