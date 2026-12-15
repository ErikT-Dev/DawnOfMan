import { describe, expect, it } from "vitest";
import { AGE_UNLOCKS } from "../../src/rules/AGE_UNLOCKS.ts";
import { DISCOVERY_DECKS } from "../../src/shared/DISCOVERY_DECKS.ts";
import { findStateProblems } from "./findStateProblems.ts";
import { startStateFor } from "./startStateFor.ts";

const SEEDS = [...Array(30).keys()].map((index) => index + 1);

function ageOfCard(card: number): number {
  return DISCOVERY_DECKS.findIndex((deck) => deck.some((candidate) => candidate.card === card));
}

describe("the simulator's later age start", () => {
  it("starts with a seeded deck in play from age 0 to 5, nearly empty, and the earlier decks empty", () => {
    const states = SEEDS.map((seed) => startStateFor(4, seed, "later_age"));
    expect(new Set(states.map(({ deckInPlay }) => deckInPlay))).toEqual(
      new Set([0, 1, 2, 3, 4, 5]),
    );
    states.forEach((state) => {
      expect(state.cardRow).toHaveLength(3);
      expect(state.decks[state.deckInPlay]).toHaveLength(2);
      expect(state.decks.slice(0, state.deckInPlay).flat()).toEqual([]);
      expect(findStateProblems(state)).toEqual([]);
    });
  });

  it("gives each tribe the age before the deck in play, its parts and mastered ages, and a card to complete of that age or the next", () => {
    SEEDS.map((seed) => startStateFor(4, seed, "later_age")).forEach((state) => {
      const earlierAges = AGE_UNLOCKS.slice(1, state.deckInPlay);
      state.tribes.forEach((tribe) => {
        expect(tribe.age).toBe(Math.max(0, state.deckInPlay - 1));
        expect(tribe.masteredAges).toHaveLength(earlierAges.length);
        earlierAges.flat().forEach((part) => {
          expect(tribe.unlocked).toContain(part);
        });
        expect(tribe.cards.map(({ card }) => ageOfCard(card))).toEqual([
          state.deckInPlay + (tribe.seat % 2),
        ]);
        expect(tribe.cards[0]?.discovered).toHaveLength(2);
      });
    });
  });

  it("starts the same match again from the same seed", () => {
    expect(startStateFor(3, 7, "later_age")).toEqual(startStateFor(3, 7, "later_age"));
  });
});
