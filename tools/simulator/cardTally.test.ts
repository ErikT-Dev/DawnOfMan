import { describe, expect, it } from "vitest";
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

describe("the simulator's count of cards, techs and ages", () => {
  it("counts cards taken and stolen, techs discovered, cards completed, ages mastered and the highest age", () => {
    const after = completedFirstTribe(before, 16, 1);
    const steps = [
      { action: { type: "take_card", by: 1, card: 4 }, states: { before, after: before } },
      { action: { type: "steal_card", by: 2, card: 4 }, states: { before, after: before } },
      {
        action: { type: "discover", by: 1, techs: ["Gathering", "Container"] },
        states: { before, after },
      },
      {
        action: { type: "master", by: 1, target: { kind: "age", age: 1 } },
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
      highestAge: 1,
    });
  });

  it("names each count that the simulated matches left at 0", () => {
    const options = {
      seed: 1,
      players: 2,
      start: "dealt",
      maxSteps: 0,
      acceptedActions: Number.POSITIVE_INFINITY,
      hostileShare: 0,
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
    ]);
  });
});
