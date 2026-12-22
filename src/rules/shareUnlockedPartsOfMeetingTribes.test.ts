import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";

describe("unlocking by meeting", () => {
  it("passes on what a tribe received from a tribe it met to the other tribes it meets", () => {
    const state = createStateFromGiven({
      players: 3,
      hexes: [
        { at: "-1,0", hex: 16 },
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 12 },
        { at: "2,0", hex: 7 },
        { at: "3,0", hex: 23 },
        { at: "6,0", hex: 58 },
        { at: "5,0", hex: 20 },
      ],
      tribes: {
        1: { units: [{ at: "0,0" }, { at: "-1,0" }], unlocked: ["Warrior"] },
        2: { units: [{ at: "2,0" }, { at: "6,0" }], unlocked: [] },
        3: { units: [{ at: "3,0" }, { at: "5,0" }], unlocked: ["hex exhaustion", "trade"] },
      },
    });
    const moved = apply(state, { type: "move", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    const unlocked = moved.ok ? moved.value.tribes.map((tribe) => tribe.unlocked) : [];
    const allParts = ["trade", "hex exhaustion", "Warrior"];
    expect(unlocked).toEqual([allParts, allParts, allParts]);
  });
});
