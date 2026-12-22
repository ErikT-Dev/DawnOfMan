import { describe, expect, it } from "vitest";
import type { HeldCard } from "../shared/HeldCard";
import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";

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
      { at: "2,0", hex: 23 },
      { at: "0,-1", hex: 3 },
      { at: "1,-1", hex: 43 },
      { at: "6,0", hex: 63 },
      { at: "7,0", hex: 61 },
    ],
    events: ["Empty", "Empty", "Empty"],
    tribes: { 1: first, 2: second },
  });
}

function tribeAfter(state: GameState, action: Action, seat: Seat = 1): Tribe | undefined {
  const result = apply(state, action);
  return result.ok ? result.value.tribes.find((tribe) => tribe.seat === seat) : undefined;
}

const HOME_CULTURE = heldTech(84, "Home Culture");

function homeCultureTribe(at: HexKey): GivenTribe {
  return { units: [{ at }, { at: "6,0" }], settlements: [{ level: "settlement", at }], cards: HOME_CULTURE };
}

const EXHAUSTER: GivenTribe = {
  units: [{ at: "0,0" }, { at: "-1,0" }],
  unlocked: ["hex exhaustion"],
  resources: { Opportunity: 1 },
};

describe("exhausting next to a Home Culture settlement", () => {
  it("adds nothing for a Home Culture settlement that is not connected to the hex", () => {
    const state = stateWith(EXHAUSTER, homeCultureTribe("7,0"));
    expect(tribeAfter(state, { type: "exhaust", by: 1, receivedAt: 0, at: "1,0" })?.resources.Opportunity).toBe(0);
  });

  it("makes the extra free too with the tradition Free exhaustion", () => {
    const state = stateWith(
      { ...EXHAUSTER, traditions: { "Free exhaustion": 1 }, resources: { Opportunity: 0 } },
      homeCultureTribe("2,0"),
    );
    expect(tribeAfter(state, { type: "exhaust", by: 1, receivedAt: 0, at: "1,0" })?.resources.Opportunity).toBe(0);
  });
});

describe("every build with Building", () => {
  it("counts a rebuild", () => {
    const state = stateWith({
      units: [{ at: "0,0" }, { at: "1,0" }],
      cards: heldTech(13, "Building"),
      lostSettlements: ["settlement"],
      action: 2,
      influence: 2,
      resources: { Culture: 2 },
    });
    const rebuilt = tribeAfter(state, {
      type: "rebuild",
      by: 1, receivedAt: 0,
      at: "0,0",
      helper: "1,0",
      level: "settlement",
    });
    expect(rebuilt?.action).toBe(1);
    expect(rebuilt?.resources.Skill).toBe(1);
  });
});

function foragedBy(first: GivenTribe, at: HexKey): Tribe | undefined {
  return tribeAfter(stateWith(first), { type: "forage", by: 1, receivedAt: 0, at });
}

describe("home terrain techs", () => {
  const skillForager: GivenTribe = {
    units: [{ at: "0,-1" }, { at: "-1,0" }],
    resources: { Opportunity: 1 },
  };

  it("gives 1 more Skill for a Skill hex connected to the home terrain with Making Nests", () => {
    const nests = { ...skillForager, cards: heldTech(5, "Making Nests") };
    const without = foragedBy({ ...skillForager, homeTerrain: "Forest" }, "0,-1")?.resources.Skill ?? 0;
    expect(foragedBy({ ...nests, homeTerrain: "Forest" }, "0,-1")?.resources.Skill).toBe(without + 1);
    expect(foragedBy({ ...nests, homeTerrain: "Taiga" }, "0,-1")?.resources.Skill).toBe(without);
  });

  it("gives 1 more Morale for a Morale hex on the home terrain with Spirit World", () => {
    const moraleForager: GivenTribe = {
      units: [{ at: "1,-1" }, { at: "0,0" }],
      resources: { Culture: 1 },
    };
    const spirit = { ...moraleForager, cards: heldTech(26, "Spirit World") };
    const without = foragedBy({ ...moraleForager, homeTerrain: "Forest" }, "1,-1")?.resources.Morale ?? 0;
    expect(foragedBy({ ...spirit, homeTerrain: "Forest" }, "1,-1")?.resources.Morale).toBe(without + 1);
    expect(foragedBy({ ...spirit, homeTerrain: "Taiga" }, "1,-1")?.resources.Morale).toBe(without);
  });

  it("gives Passage Rites' experience only when the hex attacked from is connected to the home terrain", () => {
    const attackers: GivenTribe = {
      units: [{ kind: "Warrior", at: "0,0" }, { at: "-1,0" }],
      unlocked: ["Warrior"],
      strength: 2,
      homeTerrain: "Tundra",
      cards: heldTech(30, "Passage Rites"),
      resources: { Opportunity: 1, Skill: 1, Morale: 1 },
    };
    const defenders: GivenTribe = { units: [{ at: "1,0" }, { at: "6,0" }] };
    const attacked = apply(stateWith(attackers, defenders), { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" });
    const escape: Action = { type: "escape", by: 2, receivedAt: 0, path: ["1,-1", "0,-1"] };
    expect(attacked.ok && tribeAfter(attacked.value, escape)?.experience).toBe(1);
  });
});
