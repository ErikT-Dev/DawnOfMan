import { describe, expect, it } from "vitest";
import { AGE_UNLOCKS } from "../../src/rules/AGE_UNLOCKS.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { cardTallyShortfalls } from "./cardTallyShortfalls.ts";
import { NO_CARD_TALLY } from "./NO_CARD_TALLY.ts";
import { simulateMatch } from "./simulateMatch.ts";
import { tallyCardAction } from "./tallyCardAction.ts";

const before = createStateFromGiven({ tribes: { 1: {}, 2: {} } });

function completedFirstTribe(state: GameState, card: number, age: number): GameState {
  return {
    ...state,
    tribes: state.tribes.map((tribe) =>
      tribe.seat === 1
        ? { ...tribe, complete: [{ card, discovered: [], mastered: [], chosen: {} }], age }
        : tribe,
    ),
  };
}

function withDeckInPlayAndAge(state: GameState, deckInPlay: number, age: number): GameState {
  return {
    ...state,
    deckInPlay,
    tribes: state.tribes.map((tribe) =>
      tribe.seat === 1 ? { ...tribe, age, unlocked: AGE_UNLOCKS.slice(1, age + 1).flat() } : tribe,
    ),
  };
}

describe("the simulator's count of cards, techs and ages", () => {
  it("counts cards taken and stolen, techs discovered, cards completed, ages mastered and the highest age", () => {
    const after = completedFirstTribe(before, 16, 1);
    const steps = [
      {
        action: { type: "take_card", by: 1, receivedAt: 0, card: 4 },
        states: { before, after: before },
      },
      {
        action: { type: "steal_card", by: 2, receivedAt: 0, card: 4 },
        states: { before, after: before },
      },
      {
        action: { type: "discover", by: 1, receivedAt: 0, techs: ["Gathering", "Container"] },
        states: { before, after },
      },
      {
        action: { type: "master", by: 1, receivedAt: 0, target: { kind: "age", age: 1 } },
        states: { before: after, after },
      },
    ] as const;
    const tally = steps.reduce(
      (total, { action, states }) => tallyCardAction(total, action, states),
      NO_CARD_TALLY,
    );
    expect(tally).toEqual({
      cardsTaken: 2,
      techsDiscovered: 2,
      cardsCompleted: 1,
      agesMastered: 1,
      partsUnlockedByAges: 0,
      decksIntoPlay: 0,
      agesSkipped: 0,
      highestAge: 1,
    });
  });

  it("counts the parts an age mastering unlocked, decks coming into play, skipped ages and the highest age moved into", () => {
    const atAgeOne = withDeckInPlayAndAge(before, 1, 1);
    const atAgeThree = withDeckInPlayAndAge(before, 2, 3);
    const unlockedAgeThree = {
      ...atAgeThree,
      tribes: atAgeThree.tribes.map((tribe) =>
        tribe.seat === 1
          ? { ...tribe, unlocked: [...tribe.unlocked, "settlement" as const] }
          : tribe,
      ),
    };
    const steps = [
      {
        action: { type: "take_card", by: 1, receivedAt: 0, card: 4 },
        states: { before: atAgeOne, after: atAgeThree },
      },
      {
        action: { type: "master", by: 1, receivedAt: 0, target: { kind: "age", age: 3 } },
        states: { before: atAgeThree, after: unlockedAgeThree },
      },
    ] as const;
    const tally = steps.reduce(
      (total, { action, states }) => tallyCardAction(total, action, states),
      NO_CARD_TALLY,
    );
    expect(tally).toEqual({
      ...NO_CARD_TALLY,
      cardsTaken: 1,
      agesMastered: 1,
      partsUnlockedByAges: 1,
      decksIntoPlay: 1,
      agesSkipped: 1,
      highestAge: 3,
    });
  });

  it("names each count that the simulated matches left at 0", () => {
    const options = {
      seed: 1,
      players: 2,
      start: "dealt",
      maxSteps: 0,
      maxRounds: Number.POSITIVE_INFINITY,
      acceptedActions: Number.POSITIVE_INFINITY,
      hostileShare: 0,
      reorderShare: 0,
      undoShare: 0,
      leavingShare: 0,
      leavingWhileClosedShare: 0,
      closeVoteShare: 0,
      longestThinkMs: 5000,
      shouldCheckInvariants: true,
    } as const;
    const played = { options, match: simulateMatch(options) };
    const discovering = {
      ...played,
      match: {
        ...played.match,
        cardTally: { ...NO_CARD_TALLY, cardsTaken: 1, techsDiscovered: 2 },
      },
    };
    expect(cardTallyShortfalls([played, discovering])).toEqual([
      "the simulated matches completed no cards",
      "the simulated matches mastered no ages",
      "the simulated matches unlocked no part by mastering an age",
      "the simulated matches brought no next deck into play",
      "the simulated matches skipped no age",
      "no tribe in the simulated matches moved into age 2 or later; the highest was 0",
    ]);
  });
});
