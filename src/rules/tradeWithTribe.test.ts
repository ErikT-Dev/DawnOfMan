import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

function stateWith(first: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "-1,0", hex: 16 },
      { at: "6,0", hex: 20 },
    ],
    tribes: {
      1: { units: [{ at: "0,0" }, { at: "-1,0" }], unlocked: ["trade"], ...first },
      2: { units: [{ at: "1,0" }, { at: "6,0" }] },
    },
  });
}

function tradeWith(state: GameState, partner: Seat): ReturnType<typeof apply> {
  return apply(state, { type: "trade", by: 1, with: partner, gain: "Food" });
}

describe("trading", () => {
  it("refuses a trade with the trading tribe itself", () => {
    expect(tradeWith(stateWith({}), 1)).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("refuses a trade with a seat that has no tribe in the match", () => {
    expect(tradeWith(stateWith({}), 3)).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("loses Food traded for above the Food limit and still costs the Action", () => {
    const traded = tradeWith(stateWith({ food: 6 }), 2);
    const trader = traded.ok ? traded.value.tribes.find((tribe) => tribe.seat === 1) : undefined;
    expect({ food: trader?.food, action: trader?.action }).toEqual({ food: 6, action: 1 });
  });
});
