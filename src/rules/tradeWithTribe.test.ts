import { describe, expect, it } from "vitest";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

function stateWith(first: GivenTribe, second: GivenTribe = {}): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "-1,0", hex: 16 },
      { at: "6,0", hex: 20 },
    ],
    tribes: {
      1: { units: [{ at: "0,0" }, { at: "-1,0" }], unlocked: ["trade"], ...first },
      2: { units: [{ at: "1,0" }, { at: "6,0" }], ...second },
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
  it("refuses a trade before the tribe has unlocked trade", () => {
    expect(tradeWith(stateWith({ unlocked: [] }), 2)).toEqual({ ok: false, error: "not_unlocked" });
  });

  it("refuses a second trade with the same tribe", () => {
    expect(tradeWith(stateWith({ tradedWith: [2] }), 2)).toEqual({ ok: false, error: "limit_reached" });
  });

  it("refuses a trade with a tribe whose Humans are out of trade range", () => {
    expect(tradeWith(stateWith({ units: [{ at: "-1,0" }] }), 2)).toEqual({
      ok: false,
      error: "out_of_trade_range",
    });
  });

  it("refuses a trade without an Action to pay", () => {
    expect(tradeWith(stateWith({ action: 0 }), 2)).toEqual({ ok: false, error: "cannot_pay" });
  });

  it("trades through tapped Humans on both sides, since trading taps no unit", () => {
    const traded = tradeWith(
      stateWith({ units: [{ at: "0,0", isTapped: true }] }, { units: [{ at: "1,0", isTapped: true }] }),
      2,
    );
    const trader = traded.ok ? traded.value.tribes.find((tribe) => tribe.seat === 1) : undefined;
    expect({ ok: traded.ok, tradedWith: trader?.tradedWith }).toEqual({ ok: true, tradedWith: [2] });
  });

  it("gives an Action back when the trade gains an Action", () => {
    const traded = apply(stateWith({ action: 1 }), { type: "trade", by: 1, with: 2, gain: "Action" });
    const trader = traded.ok ? traded.value.tribes.find((tribe) => tribe.seat === 1) : undefined;
    expect({ action: trader?.action, tradedWith: trader?.tradedWith }).toEqual({ action: 1, tradedWith: [2] });
  });
});
