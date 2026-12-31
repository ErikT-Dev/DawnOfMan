import { describe, expect, it } from "vitest";
import type { EventCard } from "../shared/EventCard";
import type { HexKey } from "../shared/HexKey";
import type { ResourcePool } from "../shared/ResourcePool";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GivenTribe } from "./GivenTribe";
import { viewFor } from "./viewFor";

const NO_EVENTS: ReadonlyArray<EventCard> = ["Empty", "Empty", "Empty"];
const PLENTY: ReadonlyArray<EventCard> = ["Empty", "Empty", "Fruits"];

function overflowingOf(
  tribe: GivenTribe,
  { events = NO_EVENTS, turn = 1 }: { events?: ReadonlyArray<EventCard>; turn?: 1 | 2 } = {},
): ReadonlyArray<HexKey> {
  const state = createStateFromGiven({
    turn,
    events,
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 5 },
      { at: "0,1", hex: 11 },
      { at: "1,-1", hex: 64 },
      { at: "2,-1", hex: 65 },
      { at: "4,0", hex: 23 },
    ],
    tribes: { 1: tribe, 2: { units: [{ at: "4,0" }], food: 6 } },
  });
  return viewFor(state, 1, 0).own.overflowingForages;
}

function forager(at: HexKey, resources: Partial<ResourcePool>): GivenTribe {
  return { units: [{ at }], food: 6, health: 6, resources };
}

describe("where foraging gives more resources than fit", () => {
  it("names a hex whose resource meets a full pool", () => {
    expect(overflowingOf(forager("1,0", { Opportunity: 6 }))).toEqual(["1,0"]);
  });

  it("names no hex while the pool has room, or when foraging gives no resource", () => {
    expect(overflowingOf(forager("1,0", { Opportunity: 5 }))).toEqual([]);
    expect(overflowingOf(forager("0,0", { Opportunity: 6 }))).toEqual([]);
  });

  it("names a Plenty hex where one of the choices is a resource that does not fit", () => {
    const almostFull = forager("0,1", { Opportunity: 5 });
    expect(overflowingOf(almostFull)).toEqual([]);
    expect(overflowingOf(almostFull, { events: PLENTY })).toEqual(["0,1"]);
  });

  it("counts the room made by the resources that foraging costs", () => {
    expect(overflowingOf(forager("1,-1", { Opportunity: 6 }))).toEqual([]);
    expect(overflowingOf(forager("2,-1", { Culture: 6 }))).toEqual([]);
  });

  it("names no hex for a unit that cannot forage now", () => {
    const full = { Opportunity: 6 };
    expect(overflowingOf(forager("1,0", full), { turn: 2 })).toEqual([]);
    expect(overflowingOf({ ...forager("1,0", full), units: [{ at: "1,0", isTapped: true }] })).toEqual(
      [],
    );
  });
});
