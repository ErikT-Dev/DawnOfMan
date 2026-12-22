import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";

const OTHER: GivenTribe = { units: [{ at: "6,0" }], food: 6 };

function stateWith(first: GivenTribe, second: GivenTribe = OTHER): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "2,0", hex: 11 },
      { at: "-1,0", hex: 16 },
      { at: "6,0", hex: 23 },
    ],
    tribes: { 1: first, 2: second },
  });
}

function firstTribeAfter(state: GameState, action: Parameters<typeof apply>[1]): Tribe | undefined {
  const result = apply(state, action);
  return result.ok ? result.value.tribes.find((tribe) => tribe.seat === 1) : undefined;
}

describe("what settlements do", () => {
  it("adds the settlement's Food bonus to the Leader's", () => {
    const state = stateWith({
      units: [{ at: "1,0" }, { at: "-1,0", kind: "Leader" }],
      settlements: [{ level: "settlement", at: "0,0" }],
      food: 0,
    });
    expect(firstTribeAfter(state, { type: "forage", by: 1, receivedAt: 0, at: "-1,0" })?.food).toBe(5);
  });

  it("gives another tribe's forage next to the settlement no Food bonus", () => {
    const state = stateWith(
      { units: [{ at: "-1,0" }], food: 0 },
      { units: [{ at: "6,0" }], settlements: [{ level: "settlement", at: "0,0" }] },
    );
    expect(firstTribeAfter(state, { type: "forage", by: 1, receivedAt: 0, at: "-1,0" })?.food).toBe(3);
  });

  it("leaves a city's hex unforaged when its cost cannot be paid", () => {
    const state = stateWith({
      units: [{ at: "1,0" }],
      settlements: [{ level: "city", at: "2,0" }],
      food: 2,
    });
    const tribe = firstTribeAfter(state, { type: "end_turn", by: 1, receivedAt: 0 });
    expect(tribe?.resources.Birth).toBe(0);
    expect(tribe?.craft).toBe(1);
  });

  it("gives 1 craft for the village and 1 for the city", () => {
    const state = stateWith({
      units: [{ at: "1,0" }],
      settlements: [
        { level: "village", at: "-1,0" },
        { level: "city", at: "2,0" },
      ],
      food: 6,
    });
    expect(firstTribeAfter(state, { type: "end_turn", by: 1, receivedAt: 0 })?.craft).toBe(2);
  });

  it("refuses a Human's move onto another tribe's empty city", () => {
    const state = stateWith(
      { units: [{ at: "1,0" }] },
      { units: [{ at: "6,0" }], settlements: [{ level: "city", at: "0,0" }] },
    );
    expect(apply(state, { type: "move", by: 1, receivedAt: 0, from: "1,0", to: "0,0" })).toEqual({
      ok: false,
      error: "cannot_enter",
    });
  });

  it("lets the tribe's own unit move onto its settlement", () => {
    const state = stateWith({ units: [{ at: "1,0" }], settlements: [{ level: "settlement", at: "0,0" }] });
    expect(apply(state, { type: "move", by: 1, receivedAt: 0, from: "1,0", to: "0,0" }).ok).toBe(true);
  });
});
