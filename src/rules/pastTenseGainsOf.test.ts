import { describe, expect, it } from "vitest";
import type { HeldCard } from "../shared/HeldCard";
import type { HexKey } from "../shared/HexKey";
import type { LandType } from "../shared/LandType";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";

const MAP: ReadonlyArray<GivenHex> = [
  { at: "0,0", hex: 4 },
  { at: "-1,0", hex: 16 },
  { at: "1,0", hex: 3 },
  { at: "0,1", hex: 17 },
  { at: "1,-1", hex: 5 },
  { at: "0,-1", hex: 9 },
  { at: "-1,1", hex: 15 },
  { at: "2,-1", hex: 79 },
  { at: "2,0", hex: 12 },
  { at: "5,0", hex: 23 },
];

const TWO_HUMANS: GivenTribe = {
  units: [
    { kind: "Human", at: "0,0" },
    { kind: "Human", at: "-1,0" },
  ],
  food: 0,
};

const TWO_MOVES: ReadonlyArray<GameAction> = [
  { type: "move", by: 1, receivedAt: 0, from: "0,0", to: "1,-1" },
  { type: "move", by: 1, receivedAt: 0, from: "-1,0", to: "-1,1" },
];

function heldTech(card: number, tech: string): HeldCard {
  return { card, discovered: [tech], mastered: [], chosen: {} };
}

function accepted(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

function tribeAfterTurn(tribe: GivenTribe, actions: ReadonlyArray<GameAction>): Tribe {
  const state = createStateFromGiven({ hexes: MAP, tribes: { 1: tribe, 2: { units: [{ at: "5,0" }] } } });
  const ended = [...actions, { type: "end_turn", by: 1, receivedAt: 0 } as const].reduce(accepted, state);
  const played = ended.tribes.find((candidate) => candidate.seat === 1);
  if (played === undefined) {
    throw new Error("seat 1 has no tribe");
  }
  return played;
}

function foodGainedBy(
  card: HeldCard,
  tribe: GivenTribe,
  actions: ReadonlyArray<GameAction>,
): number {
  const withTech = tribeAfterTurn({ ...tribe, cards: [card] }, actions);
  const without = tribeAfterTurn(tribe, actions);
  return withTech.food + withTech.health - (without.food + without.health);
}

function landOf(at: HexKey): LandType | null {
  const state = createStateFromGiven({ hexes: MAP, tribes: { 1: TWO_HUMANS, 2: { units: [{ at: "5,0" }] } } });
  return state.hexes.find((hex) => hex.at === at)?.land ?? null;
}

describe("past tense effects", () => {
  it("counts a move into a Waterbody hex once", () => {
    expect(foodGainedBy(heldTech(21, "Seafood Eating"), TWO_HUMANS, TWO_MOVES)).toBe(1);
  });

  it("counts a move from or to a Waterbody hex once", () => {
    expect(foodGainedBy(heldTech(68, "Water Crossing"), TWO_HUMANS, TWO_MOVES)).toBe(1);
  });

  it("counts every Human that moved from or to a food hex", () => {
    expect(foodGainedBy(heldTech(67, "Gourd Container"), TWO_HUMANS, TWO_MOVES)).toBe(2);
  });

  it("gives nothing to Humans that did not move", () => {
    expect(foodGainedBy(heldTech(16, "Container"), TWO_HUMANS, [])).toBe(0);
  });

  it("counts a Warrior that moved to the tribe's home terrain", () => {
    const tribe: GivenTribe = {
      ...TWO_HUMANS,
      units: [
        { kind: "Warrior", at: "-1,0" },
        { kind: "Human", at: "0,0" },
      ],
      homeTerrain: landOf("-1,1"),
    };
    const moves: ReadonlyArray<GameAction> = [{ type: "move", by: 1, receivedAt: 0, from: "-1,0", to: "-1,1" }];
    expect(foodGainedBy(heldTech(53, "Catching Animals"), tribe, moves)).toBe(1);
  });

  it("follows a unit through both of its moves", () => {
    const tribe: GivenTribe = {
      ...TWO_HUMANS,
      units: [
        { kind: "Leader", at: "0,0" },
        { kind: "Human", at: "1,0" },
      ],
    };
    const moves: ReadonlyArray<GameAction> = [
      { type: "move", by: 1, receivedAt: 0, from: "0,0", to: "1,-1" },
      { type: "move", by: 1, receivedAt: 0, from: "1,-1", to: "0,-1" },
    ];
    expect(tribeAfterTurn(tribe, moves).units.map((unit) => unit.at)).toEqual(["0,-1", "1,0"]);
    expect(foodGainedBy(heldTech(16, "Container"), tribe, moves)).toBe(0);
  });

  it("gives nothing for a Leader connected to a settlement while there are none", () => {
    const tribe: GivenTribe = {
      ...TWO_HUMANS,
      units: [
        { kind: "Leader", at: "0,0" },
        { kind: "Human", at: "-1,0" },
      ],
      resources: {},
    };
    const withTech = tribeAfterTurn({ ...tribe, cards: [heldTech(147, "Religious Leader")] }, []);
    expect(withTech.resources.Culture).toBe(0);
  });

  it("gives its gain for every hunt", () => {
    const hunts: ReadonlyArray<GameAction> = [{ type: "hunt", by: 1, receivedAt: 0, at: "0,0" }];
    const tribe = tribeAfterTurn({ ...TWO_HUMANS, resources: {}, cards: [heldTech(71, "Hunting Rituals")] }, hunts);
    expect(tribe.resources.Culture).toBe(1);
    expect(tribe.turnHunts).toBe(0);
    expect(tribe.turnMoves).toEqual([]);
  });

  it("counts every Human that moved from a food hex", () => {
    expect(foodGainedBy(heldTech(4, "Egg Eating"), TWO_HUMANS, TWO_MOVES)).toBe(2);
  });

  it("gives its gain once when 2 Humans moved", () => {
    expect(foodGainedBy(heldTech(11, "Nomadic Life"), TWO_HUMANS, TWO_MOVES)).toBe(1);
  });

  it("gives nothing when fewer Humans moved than it names", () => {
    expect(foodGainedBy(heldTech(11, "Nomadic Life"), TWO_HUMANS, TWO_MOVES.slice(0, 1))).toBe(0);
  });

  it("gives its gain once when 2 of the tribe's Humans are connected", () => {
    expect(foodGainedBy(heldTech(8, "Group"), TWO_HUMANS, [])).toBe(1);
  });

  it("gives nothing when the tribe's Humans are apart", () => {
    const apart: GivenTribe = { ...TWO_HUMANS, units: [{ kind: "Human", at: "0,0" }, { kind: "Human", at: "2,0" }] };
    expect(foodGainedBy(heldTech(8, "Group"), apart, [])).toBe(0);
  });

  it("gives its gain when the Leader is connected to another unit of the tribe", () => {
    const tribe: GivenTribe = {
      ...TWO_HUMANS,
      food: 5,
      health: 4,
      units: [
        { kind: "Leader", at: "0,0" },
        { kind: "Human", at: "-1,0" },
      ],
    };
    expect(foodGainedBy(heldTech(29, "Medicine Man"), tribe, [])).toBe(1);
  });

  it("gives nothing when the Leader stands apart from the tribe's units", () => {
    const tribe: GivenTribe = {
      ...TWO_HUMANS,
      food: 5,
      health: 4,
      units: [
        { kind: "Leader", at: "0,0" },
        { kind: "Human", at: "2,0" },
      ],
    };
    expect(foodGainedBy(heldTech(29, "Medicine Man"), tribe, [])).toBe(0);
  });
});

