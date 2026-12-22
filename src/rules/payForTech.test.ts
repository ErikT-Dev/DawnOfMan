import { describe, expect, it } from "vitest";
import type { HeldCard } from "../shared/HeldCard";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import { influenceCountOf } from "./influenceCountOf";
import type { Tribe } from "./Tribe";

function held(card: number, discovered: ReadonlyArray<string>, chosen: Readonly<Record<string, string>> = {}): HeldCard {
  return { card, discovered, mastered: [], chosen };
}

function stateWith(first: GivenTribe, second: GivenTribe = {}): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "5,0", hex: 20 },
    ],
    tribes: {
      1: { units: [{ at: "0,0" }], ...first },
      2: { units: [{ at: "5,0" }], ...second },
    },
  });
}

function outcomeOf(state: GameState, intent: Parameters<typeof apply>[1]): GameState | string {
  const applied = apply(state, intent);
  return applied.ok ? applied.value : applied.error;
}

function firstTribe(outcome: GameState | string): Tribe | string {
  if (typeof outcome === "string") {
    return outcome;
  }
  return outcome.tribes.find(({ seat }) => seat === 1) ?? "no tribe";
}

function afterRound(state: GameState | string): GameState | string {
  const ended = typeof state === "string" ? state : outcomeOf(state, { type: "end_turn", by: 1, receivedAt: 0 });
  return typeof ended === "string" ? ended : outcomeOf(ended, { type: "end_turn", by: 2, receivedAt: 0 });
}

const GATHERING_LATER = { type: "choose_later", tech: "Gathering", choice: "Berry Eating", by: 1, receivedAt: 0 } as const;

describe("paying for a tech", () => {
  it("refuses a second purchase of the same tech", () => {
    const state = stateWith({ resources: { Birth: 2 }, cards: [held(90, ["Plant Breeding"])] });
    const paid = outcomeOf(state, { type: "pay", tech: "Plant Breeding", by: 1, receivedAt: 0 });
    expect(typeof paid === "string" ? paid : outcomeOf(paid, { type: "pay", tech: "Plant Breeding", by: 1, receivedAt: 0 })).toBe(
      "limit_reached",
    );
  });

  it("raises the Influence count of a tribe that bought it", () => {
    const state = stateWith({ resources: { Culture: 4 }, cards: [held(30, ["Culture Identity"])] });
    const paid = outcomeOf(state, { type: "pay", tech: "Culture Identity", by: 1, receivedAt: 0 });
    const tribe = firstTribe(paid);
    const tribes = typeof paid === "string" ? [] : paid.tribes;
    expect(typeof tribe === "string" ? tribe : influenceCountOf(tribe, tribes)).toBe(2);
  });

  it("gives the bought Food in the next morning", () => {
    const given = { food: 6, resources: { Birth: 1 }, cards: [held(90, ["Plant Breeding"])] };
    const bought = firstTribe(afterRound(outcomeOf(stateWith(given), { type: "pay", tech: "Plant Breeding", by: 1, receivedAt: 0 })));
    const notBought = firstTribe(afterRound(stateWith(given)));
    expect([bought, notBought].map((tribe) => (typeof tribe === "string" ? tribe : tribe.food))).toEqual([5, 4]);
  });

  it("refuses a tech with nothing to pay for", () => {
    const state = stateWith({ cards: [held(1, ["Learning"])] });
    expect(outcomeOf(state, { type: "pay", tech: "Learning", by: 1, receivedAt: 0 })).toBe("invalid_choice");
  });

  it("refuses a purchase the tribe cannot pay for", () => {
    const state = stateWith({ cards: [held(90, ["Plant Breeding"])] });
    expect(outcomeOf(state, { type: "pay", tech: "Plant Breeding", by: 1, receivedAt: 0 })).toBe("cannot_pay");
  });
});

describe("choosing Gathering's copy", () => {
  it("copies a food type bonus another player has", () => {
    const state = stateWith({ cards: [held(16, ["Gathering"])] }, { cards: [held(5, ["Berry Eating"])] });
    const tribe = firstTribe(outcomeOf(state, GATHERING_LATER));
    expect(typeof tribe === "string" ? tribe : tribe.cards[0]?.chosen).toEqual({ Gathering: "Berry Eating" });
  });

  it("copies onto a complete card too", () => {
    const state = stateWith({ complete: [16] }, { cards: [held(5, ["Berry Eating"])] });
    const tribe = firstTribe(outcomeOf(state, GATHERING_LATER));
    expect(typeof tribe === "string" ? tribe : tribe.complete[0]?.chosen).toEqual({ Gathering: "Berry Eating" });
  });

  it("refuses a second later choice", () => {
    const state = stateWith(
      { cards: [held(16, ["Gathering"], { Gathering: "Berry Eating" })] },
      { cards: [held(5, ["Berry Eating"])] },
    );
    expect(outcomeOf(state, GATHERING_LATER)).toBe("limit_reached");
  });

  it("refuses a tech no other player has", () => {
    const state = stateWith({ cards: [held(16, ["Gathering"])] });
    expect(outcomeOf(state, GATHERING_LATER)).toBe("invalid_choice");
  });

  it("refuses a tech that is not Gathering", () => {
    const state = stateWith({ cards: [held(1, ["Learning"])] });
    const intent = { type: "choose_later", tech: "Learning", choice: "Berry Eating", by: 1, receivedAt: 0 } as const;
    expect(outcomeOf(state, intent)).toBe("invalid_choice");
  });

  it("refuses a Gathering not yet discovered", () => {
    const state = stateWith({ cards: [held(16, [])] }, { cards: [held(5, ["Berry Eating"])] });
    const intent = { type: "choose_later", tech: "Gathering", choice: "Berry Eating", by: 1, receivedAt: 0 } as const;
    expect(outcomeOf(state, intent)).toBe("invalid_choice");
  });

  it("needs the choice at discovery when another player has a food type bonus", () => {
    const state = stateWith(
      { resources: { Idea: 1 }, cards: [held(16, [])] },
      { cards: [held(5, ["Berry Eating"])] },
    );
    const intent = { type: "discover", techs: ["Gathering", "Container"], by: 1, receivedAt: 0 } as const;
    expect(outcomeOf(state, intent)).toBe("invalid_choice");
  });
});
