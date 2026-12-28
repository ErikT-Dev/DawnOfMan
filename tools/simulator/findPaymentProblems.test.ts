import { describe, expect, it } from "vitest";
import { apply } from "../../src/rules/apply.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { findPaymentProblems } from "./findPaymentProblems.ts";
import { findShownPriceProblems } from "./findShownPriceProblems.ts";
import { NO_ACTION_TALLY } from "./NO_ACTION_TALLY.ts";
import { tallyAcceptedAction } from "./tallyAcceptedAction.ts";

const STATE = createStateFromGiven({
  hexes: [
    { at: "0,0", hex: 2 },
    { at: "1,0", hex: 11 },
    { at: "1,-1", hex: 12, faceDown: true },
    { at: "0,-1", hex: 19, faceDown: true },
    { at: "6,0", hex: 63 },
  ],
  tribes: {
    1: {
      units: [{ at: "0,0" }, { at: "1,0" }],
      food: 1,
      cards: [{ card: 146, discovered: ["Cheese"], mastered: [], chosen: {} }],
    },
    2: { units: [{ at: "6,0" }] },
  },
});

const BY = { by: 1, receivedAt: 0 } as const;
const ACTIONS: Readonly<Record<string, GameAction>> = {
  scout: { type: "start_scouting", unit: "0,0", at: "1,-1", ...BY },
  forage: { type: "forage", at: "1,0", ...BY },
  cheese: { type: "use_ability", tech: "Cheese", ...BY },
  guidance1: { type: "receive_spirit_guidance", number: 1, ...BY },
  endTurn: { type: "end_turn", ...BY },
};

function withOwnTribe(change: Partial<Tribe>): GameState {
  return {
    ...STATE,
    tribes: STATE.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, ...change } : tribe)),
  };
}

function actionNamed(name: string): GameAction {
  const action = ACTIONS[name];
  if (action === undefined) {
    throw new Error(`no action is named ${name}`);
  }
  return action;
}

function problemsOf(
  name: string,
  before: GameState,
  change: Partial<Tribe>,
): ReadonlyArray<string> {
  return findPaymentProblems(before, withOwnTribe(change), actionNamed(name)).map(
    ({ id, problem }) => `${id}: ${problem}`,
  );
}

describe("the simulator's check of payments", () => {
  it("finds nothing wrong with what the rules take", () => {
    for (const name of ["scout", "forage", "cheese", "guidance1"]) {
      const action = actionNamed(name);
      const applied = apply(STATE, action);
      expect(
        applied.ok ? findPaymentProblems(STATE, applied.value, action) : applied.error,
      ).toEqual([]);
    }
  });

  it("finds a payment that leaves no Health", () => {
    expect(problemsOf("guidance1", withOwnTribe({ health: 4 }), { health: 0 })).toEqual([
      "payments-leave-health: seat 1 has 0 Health after paying (receive_spirit_guidance)",
    ]);
  });

  it("finds Health taken for Food the tribe still had", () => {
    expect(problemsOf("scout", STATE, { food: 1, health: 7 })).toEqual([
      "payments-leave-health: seat 1 paid 1 Health for 0 missing Food (start_scouting)",
    ]);
    expect(problemsOf("cheese", STATE, { food: 1, health: 6 })).toEqual([
      "payments-leave-health: seat 1 paid 2 Health for 1 missing Food (use_ability)",
    ]);
  });

  it("leaves out Health lost at the end of a turn", () => {
    expect(problemsOf("endTurn", STATE, { health: 0 })).toEqual([]);
  });

  it("finds an action that did not take the price the view showed", () => {
    for (const name of ["scout", "forage", "cheese"]) {
      const action = actionNamed(name);
      const applied = apply(STATE, action);
      expect(
        applied.ok ? findShownPriceProblems(STATE, applied.value, action) : applied.error,
      ).toEqual([]);
    }
    const [problem] = findShownPriceProblems(STATE, STATE, actionNamed("cheese"));
    expect(problem?.problem).toBe(
      "seat 1 saw a price of 1 Food and 1 Health, which leaves 0 and 7, not 1 and 8 (use_ability)",
    );
  });

  it("counts Food gained by scouting apart from the price", () => {
    const before = withOwnTribe({
      cards: [{ card: 3, discovered: ["Migration"], mastered: [], chosen: {} }],
    });
    const scout = actionNamed("scout");
    const applied = apply(before, scout);
    expect(
      applied.ok ? findShownPriceProblems(before, applied.value, scout) : applied.error,
    ).toEqual([]);
    expect(findShownPriceProblems(before, withOwnTribe({ food: 0 }), scout)).toHaveLength(1);
  });

  it("counts the actions that took Health for missing Food", () => {
    const states = { before: STATE, after: STATE };
    const paidInFood = tallyAcceptedAction(NO_ACTION_TALLY, actionNamed("scout"), states);
    expect(paidInFood.healthPaidForFood).toBe(0);
    expect(tallyAcceptedAction(paidInFood, actionNamed("cheese"), states).healthPaidForFood).toBe(
      1,
    );
  });
});
