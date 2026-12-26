import { describe, expect, it } from "vitest";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { WaitingChoice } from "../shared/WaitingChoice";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenTribe } from "./GivenTribe";
import { viewFor } from "./viewFor";

const OUT_OF_SIGHT: HexKey = "3,0";
const ANIMALS_HEX = 26;
const GRAINS_HEX = 12;
const WATERBODY_HEX = 32;

const TRIBE: GivenTribe = {
  units: [{ at: "0,0" }, { at: "-1,0" }, { at: "0,-1", kind: "Warrior" }],
  unlocked: ["domestication", "hex exhaustion", "hex recovery", "settlement", "trade"],
  resources: { Production: 5, Opportunity: 5, Birth: 5, Culture: 5 },
  influence: 5,
};

function stateWith(undiscovered: ReadonlyArray<GivenHex>, tribe: GivenTribe = TRIBE): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "-1,0", hex: 16 },
      { at: "0,-1", hex: 5 },
      { at: "8,0", hex: 23 },
      { at: "1,0", hex: 19, faceDown: true },
      ...undiscovered,
    ],
    tribes: { 1: tribe, 2: { units: [{ at: "8,0" }] } },
  });
}

const LAND_THERE = stateWith([{ at: OUT_OF_SIGHT, hex: ANIMALS_HEX, faceDown: true }]);
const SEA_THERE = stateWith([]);

const INTENTS_OUT_OF_SIGHT: ReadonlyArray<GameIntent> = [
  { type: "move", from: "0,0", to: OUT_OF_SIGHT },
  { type: "start_scouting", unit: "0,0", at: OUT_OF_SIGHT },
  { type: "uncover", at: OUT_OF_SIGHT },
  { type: "finish_scouting", moveTo: OUT_OF_SIGHT },
  { type: "create", parents: ["0,0", "-1,0"], at: OUT_OF_SIGHT },
  { type: "train", at: OUT_OF_SIGHT },
  { type: "forage", at: OUT_OF_SIGHT },
  { type: "exhaust", at: OUT_OF_SIGHT },
  { type: "recover", at: OUT_OF_SIGHT },
  { type: "hunt", at: OUT_OF_SIGHT },
  { type: "attack", from: "0,-1", to: OUT_OF_SIGHT },
  { type: "build", at: OUT_OF_SIGHT, helper: "0,0" },
  { type: "upgrade", at: "0,0", helper: OUT_OF_SIGHT },
  { type: "rebuild", level: "settlement", at: OUT_OF_SIGHT, helper: "0,0" },
  { type: "domesticate", kind: "animals", unit: "0,0", at: OUT_OF_SIGHT },
  { type: "adopt_tradition", tradition: "Choose home terrain", at: OUT_OF_SIGHT },
  { type: "use_ability", tech: "Learning", unit: OUT_OF_SIGHT },
  { type: "use_ability", tech: "Learning", at: OUT_OF_SIGHT },
  { type: "lose_unit", at: OUT_OF_SIGHT },
  { type: "escape", path: ["1,-1", OUT_OF_SIGHT] },
];

function answersTo(state: GameState): ReadonlyArray<string> {
  return INTENTS_OUT_OF_SIGHT.map((intent) => {
    const result = apply(state, { ...intent, by: 1, receivedAt: 0 });
    return `${intent.type}: ${result.ok ? "accepted" : result.error}`;
  });
}

const REFUSED_AS_UNDISCOVERED = INTENTS_OUT_OF_SIGHT.map(({ type }) => `${type}: hex_face_down`);

function domesticating(kind: "animals" | "grains", hex: number): ReturnType<typeof apply> {
  const state = stateWith([{ at: "0,1", hex, faceDown: true }], {
    ...TRIBE,
    cards: [{ card: 81, discovered: ["Domestic Grain"], mastered: [], chosen: {} }],
  });
  return apply(state, { type: "domesticate", by: 1, receivedAt: 0, kind, unit: "0,0", at: "0,1" });
}

function withWaterbody(isUndiscovered: boolean): GameState {
  return stateWith(
    [
      { at: "0,1", hex: WATERBODY_HEX, faceDown: isUndiscovered },
      { at: "7,0", hex: WATERBODY_HEX, faceDown: isUndiscovered },
    ],
    { ...TRIBE, cards: [{ card: 150, discovered: ["River Routes"], mastered: [], chosen: {} }] },
  );
}

describe("what lies undiscovered", () => {
  it("is refused as undiscovered in every action aimed out of sight, over land and over sea", () => {
    expect(answersTo(LAND_THERE)).toEqual(REFUSED_AS_UNDISCOVERED);
    expect(answersTo(SEA_THERE)).toEqual(REFUSED_AS_UNDISCOVERED);
  });

  it("is refused in the same way during a scouting and while a choice waits", () => {
    const choices: ReadonlyArray<WaitingChoice> = [
      { kind: "lose_unit", by: 1 },
      { kind: "make_room", by: 1, resource: "Idea" },
    ];
    for (const state of [LAND_THERE, SEA_THERE]) {
      expect(answersTo({ ...state, scouting: { unit: "0,0", opened: [] } })).toEqual(
        REFUSED_AS_UNDISCOVERED,
      );
      for (const waitingChoice of choices) {
        expect(answersTo({ ...state, waitingChoice })).toEqual(REFUSED_AS_UNDISCOVERED);
      }
    }
  });

  it("cannot be domesticated next to the unit, whatever type lies there", () => {
    const refused = { ok: false, error: "hex_face_down" };
    expect(domesticating("animals", ANIMALS_HEX)).toEqual(refused);
    expect(domesticating("animals", GRAINS_HEX)).toEqual(refused);
    expect(domesticating("grains", GRAINS_HEX)).toEqual(refused);
  });

  it("does not bring a Human into trade range as Waterbody until it is discovered", () => {
    const trade = { type: "trade", by: 1, receivedAt: 0, with: 2, gain: "Food" } as const;
    expect(apply(withWaterbody(true), trade)).toEqual({ ok: false, error: "out_of_trade_range" });
    expect(apply(withWaterbody(false), trade).ok).toBe(true);
  });

  it("leaves every player's view the same when only land out of sight differs", () => {
    expect(viewFor(LAND_THERE, 1, 0)).toEqual(viewFor(SEA_THERE, 1, 0));
    expect(viewFor(LAND_THERE, 2, 0)).toEqual(viewFor(SEA_THERE, 2, 0));
    expect(viewFor(LAND_THERE, 1, 0).hexes).toContainEqual({ kind: "face_down", at: "1,0" });
  });
});
