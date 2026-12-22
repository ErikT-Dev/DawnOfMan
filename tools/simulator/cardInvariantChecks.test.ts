import { describe, expect, it } from "vitest";
import { createMatch } from "../../src/rules/createMatch.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { HeldCard } from "../../src/shared/HeldCard.ts";
import { findStateProblems } from "./findStateProblems.ts";

function heldCard(card: number): HeldCard {
  return { card, discovered: [], mastered: [], chosen: {} };
}

function withFirstTribe(
  state: GameState,
  cards: ReadonlyArray<number>,
  complete: ReadonlyArray<number>,
  age: number,
): GameState {
  const handed = [...cards, ...complete];
  return {
    ...state,
    decks: state.decks.map((deck) => deck.filter((card) => !handed.includes(card))),
    cardRow: state.cardRow.filter((card) => !handed.includes(card)),
    tribes: state.tribes.map((tribe, index) =>
      index === 0
        ? { ...tribe, cards: cards.map(heldCard), complete: complete.map(heldCard), age }
        : tribe,
    ),
  };
}

function idsOf(state: GameState): ReadonlyArray<string> {
  return findStateProblems(state).map(({ id }) => id);
}

describe("the simulator's card invariant checks", () => {
  const state = createMatch(2, 1, 0).state;
  const [first = 0, second = 0, third = 0, fourth = 0] = state.decks[1] ?? [];

  it("count complete cards as placed and accept an age that matches them", () => {
    expect(idsOf(withFirstTribe(state, [first], [second], 1))).toEqual([]);
  });

  it("find more incomplete cards than holding places", () => {
    expect(idsOf(withFirstTribe(state, [first, second, third, fourth], [], 0))).toEqual([
      "holding-places-respected",
    ]);
  });

  it("find an age other than the highest age of the complete cards", () => {
    expect(idsOf(withFirstTribe(state, [], [first], 2))).toEqual(["age-matches-complete-cards"]);
    expect(idsOf(withFirstTribe(state, [], [], 1))).toEqual(["age-matches-complete-cards"]);
  });
});
