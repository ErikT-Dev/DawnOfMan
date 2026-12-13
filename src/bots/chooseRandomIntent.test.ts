import { describe, expect, it } from "vitest";
import type { PlayerView } from "../shared/PlayerView";
import { chooseRandomIntent } from "./chooseRandomIntent";
import { sampleCardsView } from "../shared/testing/sampleCardsView";
import { sampleTribe } from "../shared/testing/sampleTribe";

const VIEW: PlayerView = {
  seat: 1,
  stateVersion: 1,
  round: 1,
  turn: 1,
  hexes: [
    { kind: "face_up", at: "0,0", hex: 2, land: "Meadows", forage: "Food" },
    { kind: "face_up", at: "1,0", hex: 3, land: "Forest", forage: "Skill" },
    { kind: "face_up", at: "5,5", hex: 4, land: "Taiga", forage: "Food" },
  ],
  tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, ["5,5"])],
  ...sampleCardsView(),
  waitingChoice: null,
};

const UNEXPLORED: PlayerView = {
  ...VIEW,
  hexes: VIEW.hexes.map((hex) => (hex.at === "1,0" ? { kind: "face_down", at: hex.at } : hex)),
};

function randomOf(values: ReadonlyArray<number>): () => number {
  let index = 0;
  return () => {
    const value = values[index % values.length] ?? 0;
    index += 1;
    return value;
  };
}

describe("chooseRandomIntent", () => {
  it("moves one of its own units to a neighbouring hex of the map", () => {
    expect(chooseRandomIntent(VIEW, randomOf([0, 0.9, 0]))).toEqual({
      type: "move",
      from: "0,0",
      to: "1,0",
    });
  });

  it("chooses one of its own units to lose when that choice waits for it", () => {
    const losing: PlayerView = {
      ...VIEW,
      tribes: [sampleTribe(1, ["0,0", "1,0"]), sampleTribe(2, ["5,5"])],
      waitingChoice: { kind: "lose_unit", by: 1 },
    };
    expect(chooseRandomIntent(losing, randomOf([0.9]))).toEqual({ type: "lose_unit", at: "1,0" });
  });

  it("sometimes ends the turn while a unit could still move", () => {
    expect(chooseRandomIntent(VIEW, randomOf([0, 0.1]))).toEqual({ type: "end_turn" });
  });

  it("ends the turn when its tribe has no Action left", () => {
    const tired = { ...VIEW, tribes: VIEW.tribes.map((tribe) => ({ ...tribe, action: 0 })) };
    expect(chooseRandomIntent(tired, randomOf([0.5]))).toEqual({ type: "end_turn" });
  });

  it("ends the turn when every unit has moved", () => {
    const moved = {
      ...VIEW,
      tribes: VIEW.tribes.map((tribe) => ({
        ...tribe,
        units: tribe.units.map((unit) => ({ ...unit, movesUsed: 1 })),
      })),
    };
    expect(chooseRandomIntent(moved, randomOf([0.5]))).toEqual({ type: "end_turn" });
  });

  it("ends the turn when no neighbouring hex is on the map", () => {
    const alone = { ...VIEW, hexes: VIEW.hexes.filter((hex) => hex.at !== "1,0") };
    expect(chooseRandomIntent(alone, randomOf([0, 0.9, 0]))).toEqual({ type: "end_turn" });
  });

  it("scouts from a unit next to a face-down hex and moves onto the first hex", () => {
    expect(chooseRandomIntent(UNEXPLORED, randomOf([0, 0.9, 0]))).toEqual({
      type: "scout",
      unit: "0,0",
      reveal: ["1,0"],
      moveTo: "1,0",
    });
  });

  it("turns up a second face-down hex next to the first one and may stay", () => {
    const deeper: PlayerView = {
      ...UNEXPLORED,
      hexes: [...UNEXPLORED.hexes, { kind: "face_down", at: "2,0" }],
    };
    expect(chooseRandomIntent(deeper, randomOf([0, 0.9, 0, 0, 0.9, 0.9]))).toEqual({
      type: "scout",
      unit: "0,0",
      reveal: ["1,0", "2,0"],
    });
  });

  it("ends the turn when every neighbouring hex is face down and its tribe has no Food", () => {
    const hungry = {
      ...UNEXPLORED,
      tribes: UNEXPLORED.tribes.map((tribe) => ({ ...tribe, food: 0 })),
    };
    expect(chooseRandomIntent(hungry, randomOf([0, 0.9, 0]))).toEqual({ type: "end_turn" });
  });
});
