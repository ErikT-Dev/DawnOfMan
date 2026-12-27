import { describe, expect, it } from "vitest";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { TileChoices } from "../shared/TileChoices";
import type { UnitTileChoices } from "../shared/UnitTileChoices";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenTribe } from "./GivenTribe";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import { viewFor } from "./viewFor";

const MAP: ReadonlyArray<GivenHex> = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 26 },
  { at: "-1,0", hex: 16 },
  { at: "0,1", hex: 3 },
  { at: "1,-1", hex: 19, faceDown: true },
  { at: "-1,1", hex: 5, exhaustedBy: 2 },
  { at: "0,-1", hex: 10 },
  { at: "6,0", hex: 23 },
];

const RICH: GivenTribe = {
  units: [{ at: "0,0" }, { at: "1,0" }, { kind: "Warrior", at: "-1,0" }],
  unlocked: [
    "Warrior",
    "settlement",
    "village",
    "city",
    "domestication",
    "hex exhaustion",
    "hex recovery",
  ],
  action: 9,
  influence: 9,
  strength: 9,
  resources: {
    Opportunity: 9,
    Skill: 9,
    Culture: 9,
    Morale: 9,
    Production: 9,
    Idea: 9,
    Birth: 9,
  },
};

const RIVAL: GivenTribe = { units: [{ at: "-1,1" }, { at: "6,0" }] };

function stateWith(first: GivenTribe, second: GivenTribe = RIVAL): GameState {
  return createStateFromGiven({ hexes: MAP, tribes: { 1: first, 2: second } });
}

function choicesIn(state: GameState): TileChoices {
  return viewFor(state, 1, 0).own.tileChoices;
}

function choicesOfUnit(state: GameState, unit: HexKey): UnitTileChoices | undefined {
  return choicesIn(state).units.find((choices) => choices.unit === unit);
}

function isAccepted(state: GameState, intent: GameIntent): boolean {
  return apply(state, { ...intent, by: 1, receivedAt: 0 }).ok;
}

function acceptedPlaces(
  state: GameState,
  intentAt: (at: HexKey) => GameIntent,
): ReadonlyArray<HexKey> {
  return MAP.filter((hex) => hex.faceDown !== true)
    .map(({ at }) => at)
    .filter((at) => isAccepted(state, intentAt(at)))
    .sort();
}

function sorted(places: ReadonlyArray<HexKey> = []): ReadonlyArray<HexKey> {
  return [...places].sort();
}

function placesOffered(choices: UnitTileChoices): ReadonlyArray<unknown> {
  const { move, scout, attack, create, buildHelpers, upgradeHelpers, rebuild, domesticate } = choices;
  return [
    ...move,
    ...scout,
    ...attack,
    ...create,
    ...buildHelpers,
    ...upgradeHelpers,
    ...rebuild,
    ...domesticate,
  ];
}

describe("the tiles the view says can be chosen", () => {
  it("lists exactly the discovered tiles the match accepts for each action", () => {
    const state = stateWith(RICH);
    const human = choicesOfUnit(state, "0,0");
    const warrior = choicesOfUnit(state, "-1,0");
    const pairs = [
      [human?.move, acceptedPlaces(state, (to) => ({ type: "move", from: "0,0", to }))],
      [warrior?.move, acceptedPlaces(state, (to) => ({ type: "move", from: "-1,0", to }))],
      [warrior?.attack, acceptedPlaces(state, (to) => ({ type: "attack", from: "-1,0", to }))],
      [
        human?.create.find(({ partner }) => partner === "1,0")?.at,
        acceptedPlaces(state, (at) => ({ type: "create", parents: ["0,0", "1,0"], at })),
      ],
      [
        human?.buildHelpers,
        acceptedPlaces(state, (helper) => ({ type: "build", at: "0,0", helper })),
      ],
      [
        choicesOfUnit(state, "1,0")?.domesticate.find(({ kind }) => kind === "grains")?.at,
        acceptedPlaces(state, (at) => ({ type: "domesticate", kind: "grains", unit: "1,0", at })),
      ],
      [choicesIn(state).exhaust, acceptedPlaces(state, (at) => ({ type: "exhaust", at }))],
      [choicesIn(state).recover, acceptedPlaces(state, (at) => ({ type: "recover", at }))],
      [
        choicesIn(state).homeTerrain,
        acceptedPlaces(state, (at) => ({
          type: "adopt_tradition",
          tradition: "Choose home terrain",
          at,
        })),
      ],
    ] as const;
    expect(pairs.map(([listed]) => sorted(listed))).toEqual(pairs.map(([, accepted]) => accepted));
    expect(pairs.map(([, accepted]) => accepted.length > 0)).toEqual(pairs.map(() => true));
    const withoutScouting = choicesIn(state).units.map((choices) => ({ ...choices, scout: [] }));
    expect(JSON.stringify({ ...choicesIn(state), units: withoutScouting })).not.toContain("1,-1");
  });

  it("lists for scouting exactly the undiscovered tiles the match lets each unit uncover", () => {
    const state = stateWith(RICH);
    for (const unit of ["0,0", "1,0", "-1,0"] as const) {
      const accepted = MAP.map(({ at }) => at).filter((at) =>
        isAccepted(state, { type: "start_scouting", unit, at }),
      );
      expect(choicesOfUnit(state, unit)?.scout).toEqual(accepted);
    }
    expect(choicesOfUnit(state, "0,0")?.scout).toEqual(["1,-1"]);
    expect(choicesOfUnit(state, "-1,0")?.scout).toEqual([]);
  });

  it("offers no scouting to a tapped unit, one without a move left or a tribe that cannot pay", () => {
    const tapped = stateWith({ ...RICH, units: [{ at: "0,0", isTapped: true }] });
    const poor = stateWith({ ...RICH, influence: 0 });
    const fresh = stateWith(RICH);
    const moved: GameState = {
      ...fresh,
      tribes: fresh.tribes.map((tribe) => ({
        ...tribe,
        units: tribe.units.map((unit) => ({ ...unit, movesUsed: MOVES_PER_TURN[unit.kind] })),
      })),
    };
    const refusals = [tapped, moved, poor].map((state) =>
      apply(state, { type: "start_scouting", unit: "0,0", at: "1,-1", by: 1, receivedAt: 0 }),
    );
    expect(refusals).toEqual(
      ["unit_tapped", "no_move_left", "cannot_pay"].map((error) => ({ ok: false, error })),
    );
    for (const state of [tapped, moved, poor]) {
      expect(choicesOfUnit(state, "0,0")?.scout).toEqual([]);
    }
  });

  it("offers a neighbouring enemy only to a Warrior strong enough to attack it", () => {
    expect(choicesOfUnit(stateWith(RICH), "-1,0")?.attack).toEqual(["-1,1"]);
    expect(choicesOfUnit(stateWith(RICH), "0,0")?.attack).toEqual([]);
    const strong = { ...RIVAL, strength: 20 };
    expect(choicesOfUnit(stateWith(RICH, strong), "-1,0")?.attack).toEqual([]);
  });

  it("offers a settlement to attack only when the conquest can be paid too", () => {
    const settled: GivenTribe = {
      units: [{ at: "6,0" }],
      settlements: [{ level: "settlement", at: "-1,1" }],
    };
    expect(choicesOfUnit(stateWith(RICH, settled), "-1,0")?.attack).toEqual(["-1,1"]);
    const poor = { ...RICH, influence: 0 };
    expect(choicesOfUnit(stateWith(poor, settled), "-1,0")?.attack).toEqual([]);
  });

  it("offers an attack also when the forage that comes with it needs a choice of its own", () => {
    const state = createStateFromGiven({
      hexes: MAP.map((hex) => (hex.at === "-1,1" ? { at: "-1,1", hex: 1 } : hex)),
      tribes: { 1: RICH, 2: RIVAL },
      events: ["Empty", "Empty", "Wetlands"],
    });
    const attack = { type: "attack", by: 1, receivedAt: 0, from: "-1,0", to: "-1,1" } as const;
    expect(apply(state, attack)).toEqual({ ok: false, error: "invalid_choice" });
    expect(choicesOfUnit(state, "-1,0")?.attack).toEqual(["-1,1"]);
  });

  it("offers the helpers for an upgrade and for each lost level", () => {
    const settled = { ...RICH, settlements: [{ level: "settlement", at: "0,0" }] } as const;
    expect(choicesOfUnit(stateWith(settled), "0,0")).toMatchObject({
      buildHelpers: [],
      upgradeHelpers: ["1,0"],
      rebuild: [],
    });
    const lost = { ...RICH, lostSettlements: ["village"] } as const;
    expect(choicesOfUnit(stateWith(lost), "0,0")?.rebuild).toEqual([
      { level: "village", helpers: ["1,0"] },
    ]);
  });

  it("offers nothing that cannot be paid for", () => {
    const choices = choicesIn(stateWith({ ...RICH, resources: {}, action: 0, influence: 0 }));
    expect(choices.units.flatMap(placesOffered)).toEqual([]);
    expect([choices.exhaust, choices.recover, choices.homeTerrain]).toEqual([[], [], []]);
  });

  it("offers nothing outside the player's turn, while a choice waits or once the match is over", () => {
    const state = stateWith(RICH);
    const nothing = { units: [], exhaust: [], recover: [], homeTerrain: [], escape: [] };
    expect(viewFor(state, 2, 0).own.tileChoices).toEqual(nothing);
    expect(choicesIn({ ...state, waitingChoice: { kind: "lose_unit", by: 1 } })).toEqual(nothing);
    expect(choicesIn({ ...state, winners: [1] })).toEqual(nothing);
    expect(choicesIn({ ...state, closedAt: 5 })).toEqual(nothing);
  });

  it("gives the escaping player each last tile once, with the first free way there", () => {
    const state: GameState = {
      ...stateWith(RICH),
      waitingChoice: {
        kind: "escape",
        by: 2,
        at: "0,1",
        paths: [
          ["0,0", "1,0"],
          ["1,1", "1,0"],
          ["0,2", "0,3"],
        ],
      },
    };
    expect(viewFor(state, 2, 0).own.tileChoices.escape).toEqual([
      { at: "1,0", path: ["0,0", "1,0"] },
      { at: "0,3", path: ["0,2", "0,3"] },
    ]);
    expect(choicesIn(state).escape).toEqual([]);
  });
});
