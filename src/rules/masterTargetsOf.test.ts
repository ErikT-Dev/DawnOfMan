import { describe, expect, it } from "vitest";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import { viewFor } from "./viewFor";

function stateWith(first: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "5,0", hex: 20 },
    ],
    tribes: {
      1: { units: [{ at: "0,0" }], action: 4, resources: { Production: 4 }, ...first },
      2: { units: [{ at: "5,0" }] },
    },
  });
}

const READY_TO_MASTER: GivenTribe = {
  age: 2,
  masteredAges: [1],
  cards: [
    { card: 7, discovered: ["Body Language"], mastered: [], chosen: {} },
    {
      card: 4,
      discovered: ["Animal Matter", "Carrion Eating", "Egg Eating"],
      mastered: [],
      chosen: {},
    },
    {
      card: 42,
      discovered: ["Cooking Food"],
      mastered: [],
      chosen: { "Cooking Food": "Health +1 Health" },
    },
    { card: 1, discovered: ["Learning", "Curiosity"], mastered: [], chosen: {} },
  ],
};

describe("the mastering targets in the view", () => {
  it("lists discovered Master techs, cards ready to master and reached ages not yet mastered", () => {
    const view = viewFor(stateWith(READY_TO_MASTER), 2, 1);
    expect(view.tribes.find(({ seat }) => seat === 1)?.masterTargets).toEqual([
      { kind: "tech", tech: "Body Language" },
      { kind: "tech", tech: "Cooking Food" },
      { kind: "card", card: 4 },
      { kind: "age", age: 2 },
    ]);
  });

  it("lists only targets the engine accepts", () => {
    const state = stateWith(READY_TO_MASTER);
    const targets = viewFor(state, 1, 1).tribes.find(({ seat }) => seat === 1)?.masterTargets ?? [];
    expect(targets.length).toBeGreaterThan(0);
    for (const target of targets) {
      expect(apply(state, { type: "master", target, by: 1, receivedAt: 0 }).ok).toBe(true);
    }
  });

  it("lists a tech mastered as often as it allows no more, nor a mastered age", () => {
    const view = viewFor(
      stateWith({
        age: 1,
        masteredAges: [1],
        cards: [
          { card: 7, discovered: ["Body Language"], mastered: ["Body Language"], chosen: {} },
        ],
      }),
      1,
      1,
    );
    expect(view.tribes.find(({ seat }) => seat === 1)?.masterTargets).toEqual([]);
  });
});
