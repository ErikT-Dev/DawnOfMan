import { describe, expect, it } from "vitest";
import { createStateFromGiven } from "./createStateFromGiven";
import { viewFor } from "./viewFor";

const HEXES = [
  { at: "0,0", hex: 2 },
  { at: "3,0", hex: 4 },
] as const;

describe("the viewing tribe's Learnings", () => {
  it("sums what the techs add to each kind of hex into one tile bonus, apart from the Learnings", () => {
    const state = createStateFromGiven({
      hexes: HEXES,
      tribes: {
        1: {
          units: [{ at: "0,0" }],
          cards: [
            { card: 2, discovered: ["Picking Up Items", "Hand Using"], mastered: [], chosen: {} },
            {
              card: 3,
              discovered: ["Greens Eating", "Migration", "Walking Upright"],
              mastered: [],
              chosen: {},
            },
          ],
        },
        2: { units: [{ at: "3,0" }] },
      },
    });
    expect(viewFor(state, 1, 0).own.tileBonuses).toEqual([
      {
        hexes: "Skill",
        connectedTo: null,
        gain: { Skill: 2, Food: 1 },
        at: [],
        from: ["Picking Up Items", "Hand Using", "Walking Upright"],
      },
      {
        hexes: "Leafy Greens",
        connectedTo: null,
        gain: { Food: 1 },
        at: [],
        from: ["Greens Eating"],
      },
    ]);
    expect(viewFor(state, 1, 0).own.learnings.bonuses).toEqual([
      { text: "Scouting +1 Food", from: ["Migration"] },
    ]);
    expect(viewFor(state, 2, 0).own.learnings).toEqual({ bonuses: [], lasting: [] });
  });

  it("lists the abilities and bonuses by their text, each with its techs", () => {
    const state = createStateFromGiven({
      hexes: HEXES,
      tribes: {
        1: {
          units: [{ at: "0,0" }],
          cards: [
            { card: 1, discovered: ["Learning", "Scanning Nature"], mastered: [], chosen: {} },
            { card: 17, discovered: ["Planning", "Counting"], mastered: [], chosen: {} },
          ],
        },
        2: { units: [{ at: "3,0" }] },
      },
    });
    const { learnings, tileBonuses } = viewFor(state, 1, 0).own;
    expect(learnings.bonuses).toEqual([
      { text: "Ability: -1 Influence +1 Food (limit 1)", from: ["Learning"] },
      { text: "While escaping you can choose direction", from: ["Planning"] },
      { text: "Trade +1 Skill", from: ["Counting"] },
    ]);
    expect(tileBonuses).toEqual([
      {
        hexes: "Experimenting",
        connectedTo: null,
        gain: { Skill: 1 },
        at: [],
        from: ["Scanning Nature"],
      },
    ]);
  });

  it("names a tech once for each time its text counts, however many effects the text has", () => {
    const state = createStateFromGiven({
      hexes: HEXES,
      tribes: {
        1: {
          units: [{ at: "0,0" }],
          cards: [
            { card: 6, discovered: ["Scouting"], mastered: [], chosen: {} },
            {
              card: 113,
              discovered: ["Iron Weapons"],
              mastered: ["Iron Weapons", "Iron Weapons"],
              chosen: {},
            },
          ],
        },
        2: { units: [{ at: "3,0" }] },
      },
    });
    expect(viewFor(state, 1, 0).own.learnings.bonuses).toEqual([
      { text: "Scouting +1 hex and +1 Food", from: ["Scouting"] },
      { text: "+1 Strength", from: ["Iron Weapons", "Iron Weapons"] },
    ]);
  });

  it("lists the lasting gains with where each came from", () => {
    const state = createStateFromGiven({
      hexes: HEXES,
      tribes: {
        1: {
          units: [{ at: "0,0" }],
          age: 2,
          masteredAges: [1],
          unlocked: ["trade", "hex exhaustion", "Warrior"],
          homeTerrain: "Shrublands",
          traditions: { "Choose home terrain": 1, "Better storage": 2, "Free recovery": 1 },
          spiritGuidance: [3, 5],
          domesticated: [{ kind: "animals", at: "2,0" }],
          markedBoxes: [10],
          cards: [
            { card: 17, discovered: ["Counting"], mastered: [], chosen: {} },
            { card: 10, discovered: ["Storing Food"], mastered: [], chosen: {} },
          ],
        },
        2: { units: [{ at: "3,0" }] },
      },
    });
    expect(viewFor(state, 1, 0).own.learnings.lasting).toEqual([
      { kind: "unlocked", part: "trade", from: { kind: "tech", tech: "Counting" } },
      { kind: "unlocked", part: "hex exhaustion", from: { kind: "age", age: 1 } },
      { kind: "unlocked", part: "Warrior", from: { kind: "met_tribe" } },
      {
        kind: "home_terrain",
        terrain: "Shrublands",
        from: { kind: "tradition", tradition: "Choose home terrain", times: 1 },
      },
      { kind: "change", change: "food_limit", amount: 3, from: { kind: "tech", tech: "Storing Food" } },
      {
        kind: "change",
        change: "food_limit",
        amount: 6,
        from: { kind: "tradition", tradition: "Better storage", times: 2 },
      },
      {
        kind: "change",
        change: "upkeep_level",
        amount: 1,
        from: { kind: "tradition", tradition: "Choose home terrain", times: 1 },
      },
      {
        kind: "change",
        change: "upkeep_level",
        amount: 2,
        from: { kind: "tradition", tradition: "Better storage", times: 2 },
      },
      {
        kind: "change",
        change: "upkeep_level",
        amount: 1,
        from: { kind: "tradition", tradition: "Free recovery", times: 1 },
      },
      { kind: "change", change: "upkeep_level", amount: -2, from: { kind: "age", age: 2 } },
      {
        kind: "change",
        change: "upkeep_level",
        amount: -3,
        from: { kind: "domestication", domestication: "animals" },
      },
      { kind: "change", change: "upkeep_level", amount: -1, from: { kind: "spirit_guidance", guidance: 3 } },
      { kind: "change", change: "upkeep_level", amount: -1, from: { kind: "spirit_guidance", guidance: 5 } },
      {
        kind: "change",
        change: "upkeep_level",
        amount: -1,
        from: { kind: "experience_box_ten", times: 1 },
      },
      {
        kind: "free",
        part: "hex recovery",
        from: { kind: "tradition", tradition: "Free recovery", times: 1 },
      },
      { kind: "domestication", domestication: "animals" },
    ]);
    expect(viewFor(state, 2, 0).own.learnings.lasting).toEqual([]);
  });
});
