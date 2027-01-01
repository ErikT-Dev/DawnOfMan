import { describe, expect, it } from "vitest";
import type { AbilityView } from "../shared/AbilityView";
import type { HeldCard } from "../shared/HeldCard";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";
import { tribeViewOf } from "./tribeViewOf";

type Action = Parameters<typeof apply>[1];

const OTHER: GivenTribe = { units: [{ at: "6,0" }, { at: "7,0" }], food: 6 };

function heldTech(card: number, tech: string): ReadonlyArray<HeldCard> {
  return [{ card, discovered: [tech], mastered: [], chosen: {} }];
}

function stateWith(first: GivenTribe, second: GivenTribe = OTHER): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "-1,0", hex: 16 },
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "2,0", hex: 26 },
      { at: "0,-1", hex: 3 },
      { at: "1,-1", hex: 6 },
      { at: "6,0", hex: 63 },
      { at: "7,0", hex: 61 },
    ],
    events: ["Empty", "Empty", "Empty"],
    tribes: { 1: first, 2: second },
  });
}

function afterActions(state: GameState, actions: ReadonlyArray<Action>): ReturnType<typeof apply> {
  return actions.reduce<ReturnType<typeof apply>>(
    (result, action) => (result.ok ? apply(result.value, action) : result),
    { ok: true, value: state },
  );
}

function abilitiesAfter(given: GivenTribe, actions: ReadonlyArray<Action>): ReadonlyArray<AbilityView> {
  const state = stateWith(given);
  const tribe = tribeAfter(state, actions);
  return tribe === undefined ? [] : tribeViewOf(tribe, state).abilities;
}

function tribeAfter(state: GameState, actions: ReadonlyArray<Action>, seat: Seat = 1): Tribe | undefined {
  const result = afterActions(state, actions);
  return result.ok ? result.value.tribes.find((tribe) => tribe.seat === seat) : undefined;
}

function firstTribe(state: GameState): Tribe | undefined {
  return state.tribes.find((tribe) => tribe.seat === 1);
}

const RAIDERS: GivenTribe = {
  units: [{ kind: "Warrior", at: "0,0" }, { at: "-1,0" }],
  unlocked: ["Warrior", "settlement", "village"],
  strength: 3,
  action: 4,
  influence: 3,
  traditions: { "More resources": 1 },
  resources: { Opportunity: 1, Skill: 1, Morale: 1, Production: 1, Culture: 4 },
};

const PALISADE = heldTech(125, "Palisade");

describe("settlement techs in combat", () => {
  it("gives a unit on a hex connected to its settlement 1 more Strength with Palisade", () => {
    const defenders: GivenTribe = {
      units: [{ at: "1,0" }, { at: "6,0" }],
      settlements: [{ level: "settlement", at: "2,0" }],
      strength: 4,
    };
    const attack: Action = { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" };
    expect(afterActions(stateWith(RAIDERS, defenders), [attack]).ok).toBe(true);
    expect(afterActions(stateWith(RAIDERS, { ...defenders, cards: PALISADE }), [attack])).toEqual({
      ok: false,
      error: "strength_too_low",
    });
  });

  it("gives an empty settlement 1 more Strength in its defence with Palisade", () => {
    const defenders: GivenTribe = {
      units: [{ at: "6,0" }, { at: "7,0" }],
      settlements: [{ level: "settlement", at: "1,0" }],
      cards: PALISADE,
    };
    const attack: Action = { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0", settlement: "destroy" };
    expect(tribeAfter(stateWith(RAIDERS, defenders), [attack], 2)?.health).toBe(7);
  });
});

describe("settlement techs in foraging", () => {
  it("gives 1 more Skill for a Skill hex connected to the settlement with Woven Basket", () => {
    const state = stateWith({
      units: [{ at: "0,-1" }, { at: "-1,0" }],
      settlements: [{ level: "settlement", at: "0,0" }],
      cards: heldTech(74, "Woven Basket"),
      resources: { Opportunity: 1 },
    });
    expect(tribeAfter(state, [{ type: "forage", by: 1, receivedAt: 0, at: "0,-1" }])?.resources.Skill).toBe(2);
  });

  it("gives 1 more Food on a settlement next to a Mountain hex with Cave Settling", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "-1,0" }],
      settlements: [{ level: "settlement", at: "0,0" }],
      cards: heldTech(69, "Cave Settling"),
      food: 0,
    });
    expect(tribeAfter(state, [{ type: "forage", by: 1, receivedAt: 0, at: "0,0" }])?.food).toBe(5);
  });
});

describe("moving to and from a settlement with Roads", () => {
  const roads: GivenTribe = {
    units: [{ at: "0,0" }, { at: "-1,0" }],
    settlements: [{ level: "settlement", at: "1,0" }],
    cards: heldTech(106, "Roads"),
    action: 2,
  };

  it("costs no Action to move onto the settlement and uses up the move", () => {
    const state = stateWith(roads);
    const moved = tribeAfter(state, [{ type: "move", by: 1, receivedAt: 0, from: "0,0", to: "1,0" }]);
    expect(moved?.action).toBe(2);
    expect(moved?.units).toContainEqual(expect.objectContaining({ at: "1,0", movesUsed: 1 }));
    expect(moved?.freeMovesUsed).toBe(0);
  });

  it("costs no Action to move off the settlement", () => {
    const state = stateWith({ ...roads, units: [{ at: "1,0" }, { at: "-1,0" }] });
    expect(tribeAfter(state, [{ type: "move", by: 1, receivedAt: 0, from: "1,0", to: "2,0" }])?.action).toBe(2);
  });

  it("still costs an Action for a move away from the settlement", () => {
    const state = stateWith(roads);
    expect(tribeAfter(state, [{ type: "move", by: 1, receivedAt: 0, from: "0,0", to: "0,-1" }])?.action).toBe(1);
  });
});

describe("counts and past effects that need a settlement", () => {
  it("raises the Action count by 1 while the tribe has a village with the tech Village", () => {
    const village: GivenTribe = { units: [{ at: "0,0" }, { at: "-1,0" }], cards: heldTech(125, "Village") };
    const withVillage = stateWith({ ...village, settlements: [{ level: "village", at: "0,0" }] });
    const withSettlement = stateWith({ ...village, settlements: [{ level: "settlement", at: "0,0" }] });
    expect(firstTribe(withVillage)?.actionCount).toBe(3);
    expect(firstTribe(withSettlement)?.actionCount).toBe(2);
  });

  it("raises the Influence count by 1 while the tribe has a city with City State", () => {
    const city: GivenTribe = { units: [{ at: "0,0" }, { at: "-1,0" }], settlements: [{ level: "city", at: "0,0" }] };
    const withTech = stateWith({ ...city, cards: heldTech(129, "City State") });
    expect((firstTribe(withTech)?.influenceCount ?? 0) - (firstTribe(stateWith(city))?.influenceCount ?? 0)).toBe(1);
  });

  it("gives Religious Leader's Culture when the Leader ends the turn next to a settlement", () => {
    const leader: GivenTribe = {
      units: [{ at: "-1,0" }, { kind: "Leader", at: "1,0" }],
      cards: heldTech(147, "Religious Leader"),
      food: 6,
    };
    const near = stateWith({ ...leader, settlements: [{ level: "settlement", at: "0,0" }] });
    const far = stateWith({ ...leader, settlements: [{ level: "settlement", at: "-1,0" }] });
    expect(tribeAfter(near, [{ type: "end_turn", by: 1, receivedAt: 0 }])?.resources.Culture).toBe(1);
    expect(tribeAfter(far, [{ type: "end_turn", by: 1, receivedAt: 0 }])?.resources.Culture).toBe(0);
  });
});

describe("settlement abilities", () => {
  const settled: GivenTribe = {
    units: [{ at: "0,0" }, { at: "1,0" }],
    settlements: [{ level: "settlement", at: "0,0" }],
    cards: heldTech(13, "Permanent Home"),
    food: 6,
  };
  const birth: Action = { type: "use_ability", by: 1, receivedAt: 0, tech: "Permanent Home", at: "0,0" };

  it("refuses Permanent Home on a hex without the tribe's settlement", () => {
    const state = stateWith(settled);
    expect(apply(state, { ...birth, at: "1,0" })).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("refuses Permanent Home without a hex", () => {
    const state = stateWith(settled);
    expect(apply(state, { type: "use_ability", by: 1, receivedAt: 0, tech: "Permanent Home" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("refuses a hunt on the hex turned into Birth, which is no food hex then", () => {
    const state = stateWith(settled);
    expect(afterActions(state, [birth, { type: "hunt", by: 1, receivedAt: 0, at: "0,0" }])).toEqual({
      ok: false,
      error: "not_a_food_hex",
    });
  });

  it("turns the hex back when the turn passes", () => {
    const state = stateWith(settled);
    expect(tribeAfter(state, [birth])?.settlementBirthHex).toBe("0,0");
    expect(tribeAfter(state, [birth, { type: "end_turn", by: 1, receivedAt: 0 }])?.settlementBirthHex).toBeNull();
  });

  it("lets a city forage its hex as Birth at the end of the turn", () => {
    const state = stateWith({
      ...settled,
      units: [{ at: "1,0" }],
      settlements: [{ level: "city", at: "0,0" }],
      food: 6,
      health: 6,
    });
    expect(tribeAfter(state, [birth, { type: "end_turn", by: 1, receivedAt: 0 }])?.resources.Birth).toBe(1);
  });

  it("refuses a hex for an ability that does not name one", () => {
    const state = stateWith({ ...settled, cards: heldTech(83, "Water Carrying") });
    expect(apply(state, { type: "use_ability", by: 1, receivedAt: 0, tech: "Water Carrying", at: "0,0" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
  });

  it("shows Permanent Home as a settlement hex ability with one use a turn, none without a settlement", () => {
    const usesLeft = [
      abilitiesAfter(settled, []),
      abilitiesAfter(settled, [birth]),
      abilitiesAfter({ ...settled, settlements: [] }, []),
    ].map((abilities) =>
      abilities.map((ability) =>
        ability.kind === "settlement_hex" ? [ability.tech, ability.usesLeft] : [ability.kind],
      ),
    );
    expect(usesLeft).toEqual([[["Permanent Home", 1]], [["Permanent Home", 0]], [["Permanent Home", 0]]]);
  });

  it("refuses Water Carrying to a tribe without a settlement and shows it with no use left", () => {
    const state = stateWith({ ...settled, settlements: [], cards: heldTech(83, "Water Carrying") });
    expect(apply(state, { type: "use_ability", by: 1, receivedAt: 0, tech: "Water Carrying" })).toEqual({
      ok: false,
      error: "invalid_choice",
    });
    const tribe = firstTribe(state);
    const abilities = tribe === undefined ? [] : tribeViewOf(tribe, state).abilities;
    expect(abilities).toContainEqual(expect.objectContaining({ tech: "Water Carrying", usesLeft: 0 }));
  });
});
