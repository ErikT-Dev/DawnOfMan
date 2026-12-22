import { describe, expect, it } from "vitest";
import type { HeldCard } from "../shared/HeldCard";
import type { UseAbilityIntent } from "../shared/UseAbilityIntent";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";

function held(card: number, discovered: ReadonlyArray<string>): HeldCard {
  return { card, discovered, mastered: [], chosen: {} };
}

function stateWith(first: GivenTribe, decks: Readonly<Record<string, ReadonlyArray<number>>> = {}): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 3 },
      { at: "5,0", hex: 20 },
    ],
    tribes: {
      1: { units: [{ at: "0,0" }], ...first },
      2: { units: [{ at: "5,0" }] },
    },
    decks,
  });
}

function using(state: GameState, intent: Omit<UseAbilityIntent, "type">): GameState | string {
  const applied = apply(state, { type: "use_ability", ...intent, by: 1, receivedAt: 0 });
  return applied.ok ? applied.value : applied.error;
}

function firstTribe(outcome: GameState | string): Tribe | string {
  if (typeof outcome === "string") {
    return outcome;
  }
  return outcome.tribes.find(({ seat }) => seat === 1) ?? "no tribe";
}

describe("using an ability", () => {
  it("refuses a tech the tribe does not have", () => {
    expect(using(stateWith({}), { tech: "Learning" })).toBe("invalid_choice");
  });

  it("refuses a tech that has no ability", () => {
    const state = stateWith({ cards: [held(1, ["Curiosity"])] });
    expect(using(state, { tech: "Curiosity" })).toBe("invalid_choice");
  });

  it("refuses an ability the tribe cannot pay for", () => {
    const state = stateWith({ influence: 0, cards: [held(1, ["Learning"])] });
    expect(using(state, { tech: "Learning" })).toBe("cannot_pay");
  });

  it("needs the option of an ability that offers two", () => {
    const state = stateWith({ cards: [held(135, ["Horse Messenger"])] });
    expect(using(state, { tech: "Horse Messenger" })).toBe("invalid_choice");
  });

  it("gives the option chosen", () => {
    const state = stateWith({ cards: [held(135, ["Horse Messenger"])] });
    const tribe = firstTribe(using(state, { tech: "Horse Messenger", choice: "Opportunity" }));
    expect(typeof tribe === "string" ? tribe : tribe.resources).toMatchObject({ Opportunity: 1, Morale: 0 });
  });

  it("gives an Action that can be spent at once", () => {
    const state = stateWith({ action: 0, cards: [held(121, ["Symbol System"])] });
    const tribe = firstTribe(using(state, { tech: "Symbol System" }));
    expect(typeof tribe === "string" ? tribe : [tribe.action, tribe.upgrades.Action]).toEqual([1, 0]);
  });

  it("refuses an ability beyond its limit", () => {
    const state = stateWith({ influence: 3, cards: [held(1, ["Learning"])] });
    const used = using(state, { tech: "Learning" });
    expect(typeof used === "string" ? used : using(used, { tech: "Learning" })).toBe("limit_reached");
  });

  it("refuses an ability that needs a settlement", () => {
    const state = stateWith({ cards: [held(83, ["Water Carrying"])] });
    expect(using(state, { tech: "Water Carrying" })).toBe("invalid_choice");
  });

  it("refuses turning a settlement hex into Birth without a settlement", () => {
    const state = stateWith({ cards: [held(13, ["Permanent Home"])] });
    expect(using(state, { tech: "Permanent Home" })).toBe("invalid_choice");
  });

  it("pays Health as an ability shows", () => {
    const state = stateWith({ food: 0, health: 5, cards: [held(90, ["Farming"])] });
    const tribe = firstTribe(using(state, { tech: "Farming" }));
    expect(typeof tribe === "string" ? tribe : [tribe.health, tribe.food]).toEqual([4, 3]);
  });
});

describe("tapping a unit for an ability", () => {
  it("needs a unit", () => {
    const state = stateWith({ cards: [held(11, ["Wide Diet"])] });
    expect(using(state, { tech: "Wide Diet" })).toBe("invalid_choice");
  });

  it("refuses a hex without a unit of the tribe", () => {
    const state = stateWith({ cards: [held(11, ["Wide Diet"])] });
    expect(using(state, { tech: "Wide Diet", unit: "1,0" })).toBe("no_such_unit");
  });

  it("taps the unit and gives the gain", () => {
    const state = stateWith({ food: 0, cards: [held(11, ["Wide Diet"])] });
    const tribe = firstTribe(using(state, { tech: "Wide Diet", unit: "0,0" }));
    expect(typeof tribe === "string" ? tribe : [tribe.food, tribe.units[0]?.isTapped]).toEqual([2, true]);
  });

  it("refuses a unit that is already tapped", () => {
    const state = stateWith({ units: [{ at: "0,0", isTapped: true }], cards: [held(11, ["Wide Diet"])] });
    expect(using(state, { tech: "Wide Diet", unit: "0,0" })).toBe("unit_tapped");
  });

  it("refuses a unit of another kind", () => {
    const state = stateWith({ cards: [held(53, ["Ambush"])] });
    expect(using(state, { tech: "Ambush", unit: "0,0" })).toBe("invalid_choice");
  });
});

describe("drawing a discovery card", () => {
  it("refuses to draw from an empty deck", () => {
    const state = stateWith({ cards: [held(63, ["Trading"])] }, { "0": [] });
    expect(using(state, { tech: "Trading" })).toBe("card_not_available");
  });

  it("draws only once a turn with the same tech", () => {
    const state = stateWith({ cards: [held(63, ["Trading"])] }, { "0": [4, 5, 6, 7, 8] });
    const drawn = using(state, { tech: "Trading" });
    expect(typeof drawn === "string" ? drawn : using(drawn, { tech: "Trading" })).toBe("limit_reached");
  });
});
