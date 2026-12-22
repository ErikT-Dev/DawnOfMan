import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

function stateWith(tribe: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "6,0", hex: 23 },
    ],
    tribes: { 1: tribe, 2: { units: [{ at: "6,0" }] } },
  });
}

describe("receiving a spirit guidance", () => {
  it("pays a Health price that leaves Health above 0 without a choice to wait for", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "1,0" }] });
    const result = apply(state, { type: "receive_spirit_guidance", by: 1, receivedAt: 0, number: 1 });
    expect(result.ok ? [result.value.tribes[0]?.health, result.value.waitingChoice] : result).toEqual([4, null]);
  });

  it("pays a price in Birth", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "1,0" }], resources: { Birth: 2 } });
    const result = apply(state, { type: "receive_spirit_guidance", by: 1, receivedAt: 0, number: 10 });
    expect(result.ok ? result.value.tribes[0]?.resources.Birth : result).toBe(0);
  });

  it("refuses a guidance without the Action to receive it", () => {
    const state = stateWith({ units: [{ at: "0,0" }, { at: "1,0" }], action: 0, resources: { Production: 2 } });
    expect(apply(state, { type: "receive_spirit_guidance", by: 1, receivedAt: 0, number: 11 })).toEqual({
      ok: false,
      error: "cannot_pay",
    });
  });
});
