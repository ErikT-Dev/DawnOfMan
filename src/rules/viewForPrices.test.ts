import { describe, expect, it } from "vitest";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import { stealCard } from "./stealCard";
import { viewFor } from "./viewFor";

const HELD = { discovered: [], mastered: [], chosen: {} } as const;

const STATE = createStateFromGiven({
  hexes: [
    { at: "1,0", hex: 32 },
    { at: "0,0", hex: 34 },
    { at: "0,-1", hex: 10 },
    { at: "5,0", hex: 34, faceDown: true },
  ],
  tribes: {
    1: {
      units: [{ at: "0,0" }],
      influence: 5,
      cards: [
        { ...HELD, card: 37, discovered: ["Water Sense"] },
        { ...HELD, card: 9 },
      ],
    },
    2: {
      units: [{ at: "1,0" }],
      unspentInfluence: 2,
      cards: [
        { ...HELD, card: 5 },
        { ...HELD, card: 2, discovered: ["Throwing"] },
      ],
    },
  },
});

function withOwnTribe(change: Partial<GameState["tribes"][number]>): GameState {
  return {
    ...STATE,
    tribes: STATE.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, ...change } : tribe)),
  };
}

function boardActionsOffered(change: Partial<GameState["tribes"][number]>): unknown {
  const { actionChecks } = viewFor(withOwnTribe(change), 1, 0).own;
  const { experienceBoxes, clearMarks, influenceToCraft } = actionChecks;
  return {
    boxes: experienceBoxes.flatMap(({ box, check }) => (check.kind === "possible" ? [box] : [])),
    clearMarks: clearMarks.kind === "possible",
    influenceToCraft: influenceToCraft.kind === "possible",
  };
}

describe("what the view tells its player about prices and bonuses", () => {
  it("prices only other tribes' cards without a discovered tech, at what stealing them costs", () => {
    expect(viewFor(STATE, 1, 0).own.stealPrices).toEqual([{ card: 5, influence: 5 }]);
    expect(viewFor(STATE, 2, 0).own.stealPrices).toEqual([{ card: 9, influence: 3 }]);
    const stolen = stealCard(STATE, { type: "steal_card", by: 1, card: 5 });
    expect(stolen.ok ? stolen.value.tribes[0]?.influence : stolen.error).toBe(0);
  });

  it("offers a box at exactly its cost, and clearing marks only while there are any", () => {
    expect(boardActionsOffered({ experience: 10, markedBoxes: [5] })).toEqual({
      boxes: [1, 3, 10],
      clearMarks: true,
      influenceToCraft: true,
    });
    expect(boardActionsOffered({ experience: 9, markedBoxes: [], influence: 0 })).toEqual({
      boxes: [1, 3, 5],
      clearMarks: false,
      influenceToCraft: false,
    });
  });

  it("lists a bonus with its condition and only the discovered tiles that meet it", () => {
    expect(viewFor(STATE, 1, 0).own.tileBonuses).toEqual([
      {
        hexes: "Health",
        connectedTo: "Waterbody",
        gain: { Health: 1 },
        at: ["0,0"],
        from: ["Water Sense"],
      },
    ]);
    expect(viewFor(STATE, 2, 0).own.tileBonuses).toEqual([]);
  });

  it("leaves a settlement hex turned into Birth this turn out of its printed type's tiles", () => {
    const turned = withOwnTribe({ settlementBirthHex: "0,0" });
    expect(viewFor(turned, 1, 0).own.tileBonuses.map(({ at }) => at)).toEqual([[]]);
  });
});
