import { describe, expect, it } from "vitest";
import type { FoodPrice } from "../shared/FoodPrice";
import { createStateFromGiven } from "./createStateFromGiven";
import { forageHex } from "./forageHex";
import type { GameState } from "./GameState";
import { viewFor } from "./viewFor";

const STATE = createStateFromGiven({
  hexes: [
    { at: "0,0", hex: 2 },
    { at: "1,0", hex: 11 },
    { at: "1,-1", hex: 12, faceDown: true },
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

function withOwnTribe(change: Partial<GameState["tribes"][number]>): GameState {
  return {
    ...STATE,
    tribes: STATE.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, ...change } : tribe)),
  };
}

function pricesIn(state: GameState): ReadonlyArray<FoodPrice> {
  return viewFor(state, 1, 0).own.foodPrices;
}

function pricedTypesIn(state: GameState): ReadonlyArray<string> {
  return pricesIn(state).map(({ action }) => action.type);
}

describe("the prices in Food and Health a view gives its player", () => {
  it("splits each cost into the Food held and Health for the Food that is missing", () => {
    expect(pricesIn(STATE)).toEqual([
      { action: { type: "scout" }, food: 1, health: 0, missingFood: 0 },
      { action: { type: "forage", at: "1,0" }, food: 1, health: 7, missingFood: 5 },
      { action: { type: "use_ability", tech: "Cheese" }, food: 1, health: 1, missingFood: 1 },
    ]);
    expect(pricesIn(withOwnTribe({ food: 3 }))).toContainEqual({
      action: { type: "receive_spirit_guidance", number: 4 },
      food: 3,
      health: 6,
      missingFood: 6,
    });
  });

  it("gives the price that foraging then takes", () => {
    const foraged = forageHex(STATE, { type: "forage", by: 1, at: "1,0" });
    const tribe = foraged.ok ? foraged.value.tribes[0] : undefined;
    expect([tribe?.food, tribe?.health]).toEqual([0, 1]);
  });

  it("leaves out what the tribe cannot pay and a spirit guidance it has received", () => {
    expect(pricedTypesIn(withOwnTribe({ food: 0, health: 1 }))).toEqual([]);
    expect(pricedTypesIn(withOwnTribe({ food: 3, spiritGuidance: [4] }))).not.toContain(
      "receive_spirit_guidance",
    );
  });

  it("prices no foraging for a tapped unit, a Warrior or a city", () => {
    const [first, second] = STATE.tribes[0]?.units ?? [];
    if (first === undefined || second === undefined) {
      throw new Error("the tribe has two units");
    }
    expect(pricedTypesIn(withOwnTribe({ units: [first, { ...second, isTapped: true }] }))).not.toContain("forage");
    expect(pricedTypesIn(withOwnTribe({ units: [first, { ...second, kind: "Warrior" }] }))).not.toContain("forage");
    expect(
      pricedTypesIn(withOwnTribe({ settlements: [{ id: 3, level: "city", at: "1,0" }] })),
    ).not.toContain("forage");
  });
});
