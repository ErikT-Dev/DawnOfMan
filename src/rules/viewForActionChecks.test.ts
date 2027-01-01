import { describe, expect, it } from "vitest";
import type { ActionCheck } from "../shared/ActionCheck";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import { NO_ACTION_CHECKS } from "../shared/NO_ACTION_CHECKS";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenMatch } from "./GivenMatch";
import type { GivenTribe } from "./GivenTribe";
import { viewFor } from "./viewFor";

const MAP: ReadonlyArray<GivenHex> = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 26 },
  { at: "-1,0", hex: 16 },
  { at: "0,1", hex: 3 },
  { at: "-1,1", hex: 5 },
  { at: "0,-1", hex: 10 },
  { at: "6,0", hex: 23 },
  { at: "7,0", hex: 61 },
];
const POSSIBLE: ActionCheck = { kind: "possible" };
const PAIR: GivenTribe = { units: [{ at: "0,0" }, { at: "1,0" }] };
const FAR: GivenTribe = { units: [{ at: "6,0" }, { at: "7,0" }] };
const RICH: GivenTribe = {
  action: 20,
  influence: 20,
  strength: 9,
  health: 6,
  resources: { Opportunity: 9, Skill: 9, Culture: 9, Morale: 9, Production: 9, Birth: 9 },
  unlocked: [
    "Warrior",
    "Leader",
    "settlement",
    "village",
    "city",
    "domestication",
    "hex exhaustion",
    "hex recovery",
    "trade",
  ],
};

function stateWith(
  first: GivenTribe,
  second: GivenTribe = FAR,
  given: GivenMatch = {},
): GameState {
  return createStateFromGiven({ hexes: MAP, tribes: { 1: first, 2: second }, ...given });
}

function checksOf(state: GameState, unit: HexKey): ReadonlyArray<UnitActionCheck> {
  const checks = viewFor(state, 1, 0).own.actionChecks.units.find((own) => own.unit === unit);
  return checks?.actions ?? [];
}

function checkOf(
  state: GameState,
  unit: HexKey,
  action: UnitActionCheck["action"],
): ActionCheck | undefined {
  return checksOf(state, unit).find((check) => check.action === action)?.check;
}

function canAct(state: GameState, unit: HexKey): boolean | undefined {
  return viewFor(state, 1, 0).own.actionChecks.units.find((own) => own.unit === unit)?.canAct;
}

function refused(reason: Extract<ActionCheck, { readonly kind: "refused" }>["reason"]): ActionCheck {
  return { kind: "refused", reason };
}

function isAccepted(state: GameState, intent: GameIntent): boolean {
  return apply(state, { ...intent, by: 1, receivedAt: 0 }).ok;
}

describe("why the view says an action cannot be taken", () => {
  it("offers each kind of unit the actions it can take at some time in the game", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { kind: "Warrior", at: "1,0" }, { kind: "Leader", at: "2,0" }],
    });
    const offered = (["0,0", "1,0", "2,0"] as const).map((unit) =>
      checksOf(state, unit).map(({ action }) => action),
    );
    expect(offered).toEqual([
      [
        "move",
        "scout",
        "forage",
        "hunt",
        "train",
        "create",
        "build",
        "upgrade",
        "rebuild",
        "domesticate",
      ],
      ["move", "scout", "hunt", "attack", "train"],
      ["move", "scout", "forage", "hunt", "attack"],
    ]);
  });

  it("calls possible what the match accepts", () => {
    const state = stateWith({ ...RICH, ...PAIR });
    const pairs: ReadonlyArray<readonly [UnitActionCheck["action"], GameIntent]> = [
      ["move", { type: "move", from: "0,0", to: "0,1" }],
      ["forage", { type: "forage", at: "0,0" }],
      ["hunt", { type: "hunt", at: "0,0" }],
      ["train", { type: "train", at: "0,0" }],
      ["create", { type: "create", parents: ["0,0", "1,0"], at: "0,1" }],
      ["build", { type: "build", at: "0,0", helper: "1,0" }],
    ];
    for (const [action, intent] of pairs) {
      expect([action, checkOf(state, "0,0", action)]).toEqual([action, POSSIBLE]);
      expect([action, isAccepted(state, intent)]).toEqual([action, true]);
    }
    expect(viewFor(state, 1, 0).own.actionChecks.exhaust).toEqual(POSSIBLE);
  });

  it("offers foraging on a Plenty tile although the player still has to choose what it adds", () => {
    const plenty = stateWith(PAIR, FAR, {
      hexes: MAP.map((hex) => (hex.at === "0,0" ? { at: "0,0", hex: 6 } : hex)),
      events: ["Empty", "Empty", "Taiga"],
    });
    const rich: GameState = {
      ...plenty,
      tribes: plenty.tribes.map((tribe) => ({
        ...tribe,
        resources: { ...tribe.resources, Skill: 2, Morale: 2 },
      })),
    };
    expect(viewFor(rich, 1, 0).hexes).toContainEqual(
      expect.objectContaining({ at: "0,0", needsPlentyChoice: true }),
    );
    expect(checkOf(rich, "0,0", "forage")).toEqual(POSSIBLE);
    expect(checkOf(plenty, "0,0", "forage")).toEqual({
      kind: "unpaid",
      needs: { Skill: 2, Morale: 2 },
    });
  });

  it("names the enemy that is too strong and what a conquest would cost", () => {
    const raider: GivenTribe = { ...RICH, units: [{ kind: "Warrior", at: "0,0" }] };
    const strong = stateWith(raider, { units: [{ at: "1,0" }], strength: 40 });
    expect(checkOf(strong, "0,0", "attack")).toEqual(refused("strength_too_low"));
    expect(checkOf(strong, "0,0", "attack_settlement")).toBeUndefined();
    const settled: GivenTribe = {
      units: [{ at: "6,0" }],
      settlements: [{ level: "settlement", at: "1,0" }],
    };
    expect(checkOf(stateWith(raider, settled), "0,0", "attack_settlement")).toEqual(POSSIBLE);
    expect(checkOf(stateWith(raider, settled), "0,0", "attack")).toEqual(refused("no_target"));
    const poor = stateWith({ ...raider, influence: 2, action: 3 }, settled);
    expect(checkOf(poor, "0,0", "attack_settlement")).toEqual({
      kind: "unpaid",
      needs: { Action: 4, Influence: 3 },
    });
  });

  it("names what keeps an enemy next to the unit from being attacked", () => {
    const raider: GivenTribe = { ...RICH, units: [{ kind: "Warrior", at: "0,0" }] };
    const storm: GivenMatch = { events: ["Meadows", "Empty", "Empty"] };
    const home: GivenTribe = {
      units: [{ at: "1,0" }],
      settlements: [{ level: "settlement", at: "1,0" }],
    };
    const settled = stateWith(raider, home);
    expect(checkOf(settled, "0,0", "attack")).toEqual(refused("invalid_choice"));
    expect(checkOf(settled, "0,0", "attack_settlement")).toEqual(POSSIBLE);
    const closed = stateWith(raider, { units: [{ at: "1,0" }] }, storm);
    expect(checkOf(closed, "0,0", "attack")).toEqual(refused("cannot_enter"));
    const closedHome = stateWith(raider, home, storm);
    expect(checkOf(closedHome, "0,0", "attack_settlement")).toEqual(refused("cannot_enter"));
  });

  it("names the enemy that comes nearest to being possible to attack", () => {
    const raider: GivenTribe = { ...RICH, units: [{ kind: "Warrior", at: "0,0" }] };
    const both: GivenTribe = { units: [{ at: "1,0" }, { at: "0,1" }], strength: 40 };
    const storm: GivenMatch = { events: ["Meadows", "Empty", "Empty"] };
    const check = checkOf(stateWith(raider, both, storm), "0,0", "attack");
    expect(check).toEqual(refused("strength_too_low"));
  });

  it("calls an upgrade locked until a level above the first is unlocked", () => {
    const locked = stateWith(PAIR);
    const unlocked = stateWith({ ...RICH, ...PAIR });
    expect(checkOf(locked, "0,0", "upgrade")).toEqual(refused("not_unlocked"));
    expect(checkOf(unlocked, "0,0", "upgrade")).toEqual(refused("cannot_build_here"));
    const settlement = { level: "settlement", at: "0,0" } as const;
    const settled = { ...RICH, ...PAIR, settlements: [settlement] };
    expect(checkOf(stateWith(settled), "0,0", "upgrade")).toEqual(POSSIBLE);
  });

  it("gives every lost level its own rebuild", () => {
    const state = stateWith({ ...RICH, ...PAIR, lostSettlements: ["settlement", "village"] });
    const rebuilds = checksOf(state, "0,0").filter(({ action }) => action === "rebuild");
    expect(rebuilds).toEqual([
      { action: "rebuild", level: "settlement", check: POSSIBLE },
      { action: "rebuild", level: "village", check: POSSIBLE },
    ]);
    expect(checksOf(stateWith(PAIR), "0,0")).toContainEqual({
      action: "rebuild",
      level: null,
      check: refused("not_unlocked"),
    });
  });

  it("does not take a helper's tapping for the unit's own", () => {
    const state = stateWith({ ...RICH, units: [{ at: "0,0" }, { at: "1,0", isTapped: true }] });
    expect(checkOf(state, "0,0", "build")).toEqual(refused("no_target"));
    expect(checkOf(state, "1,0", "build")).toEqual(refused("unit_tapped"));
    expect(checkOf(state, "1,0", "train")).toEqual(POSSIBLE);
  });

  it("reaches the limit of domestications and of exhausted tiles before any tile counts", () => {
    const exhausted = ["0,0", "1,0", "6,0"] as const;
    const state = stateWith(
      {
        ...RICH,
        ...PAIR,
        domesticated: [
          { kind: "animals", at: "0,0" },
          { kind: "grains", at: "1,0" },
        ],
      },
      { units: [{ at: "7,0" }] },
      {
        hexes: MAP.map((hex) =>
          exhausted.some((at) => at === hex.at) ? { ...hex, exhaustedBy: 1 } : hex,
        ),
      },
    );
    expect(checkOf(state, "0,0", "domesticate")).toEqual(refused("limit_reached"));
    expect(viewFor(state, 1, 0).own.actionChecks).toMatchObject({
      exhaust: refused("limit_reached"),
      recover: POSSIBLE,
    });
  });

  it("asks for the price of the second move once a unit has moved", () => {
    const state = stateWith({
      units: [{ at: "0,0", movesUsed: 1 }],
      action: 1,
      cards: [{ card: 55, discovered: ["Tactics"], mastered: [], chosen: {} }],
    });
    expect(checkOf(state, "0,0", "move")).toEqual({ kind: "unpaid", needs: { Action: 2 } });
    expect(checkOf(state, "0,0", "scout")).toEqual(refused("no_move_left"));
  });

  it("counts trading and an ability that taps the unit as something the unit can do", () => {
    const worn: ReadonlyArray<GivenHex> = [
      { at: "0,0", hex: 2, exhaustedBy: 2 },
      { at: "1,0", hex: 12 },
    ];
    const lone: GivenTribe = { units: [{ at: "0,0", movesUsed: 1 }], action: 0 };
    const near: GivenTribe = { units: [{ at: "1,0" }] };
    const idle = stateWith(lone, near, { hexes: worn });
    const trader = stateWith({ ...lone, unlocked: ["trade"], action: 1 }, near, {
      hexes: worn.map((hex) => (hex.at === "0,0" ? { at: "0,0", hex: 3, exhaustedBy: 2 } : hex)),
    });
    const tapper = stateWith(
      {
        ...lone,
        cards: [{ card: 11, discovered: ["Wide Diet"], mastered: [], chosen: {} }],
      },
      near,
      { hexes: worn },
    );
    expect([idle, trader, tapper].map((state) => canAct(state, "0,0"))).toEqual([
      false,
      true,
      true,
    ]);
  });

  it("checks nothing once the match is over or the player has left it", () => {
    const state = stateWith(PAIR);
    const left = apply(state, { type: "leave_match", by: 1, receivedAt: 0, seats: [1] });
    expect(viewFor({ ...state, winners: [2] }, 1, 0).own.actionChecks).toEqual(NO_ACTION_CHECKS);
    expect(viewFor({ ...state, closedAt: 5 }, 1, 0).own.actionChecks).toEqual(NO_ACTION_CHECKS);
    expect(left.ok && viewFor(left.value, 1, 0).own.actionChecks).toEqual(NO_ACTION_CHECKS);
  });
});
