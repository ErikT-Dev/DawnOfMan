import { describe, expect, it } from "vitest";
import type { EventHints } from "../shared/EventHints";
import { NO_EVENT_HINTS } from "../shared/NO_EVENT_HINTS";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenMatch } from "./GivenMatch";
import type { GivenTribe } from "./GivenTribe";
import { viewFor } from "./viewFor";

const OTHER: GivenTribe = { units: [{ at: "5,0" }], food: 6 };

function matchOf(tribe: GivenTribe, given: GivenMatch = {}): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "-1,0", hex: 38 },
      { at: "1,0", hex: 12 },
      { at: "0,1", hex: 5 },
      { at: "5,0", hex: 63 },
    ],
    tribes: { 1: tribe, 2: OTHER },
    ...given,
  });
}

function hintsOf(state: GameState, seat: Seat = 1): EventHints {
  return viewFor(state, seat, 0).own.eventHints;
}

function ownFoodAfter(state: GameState, action: GameAction): number | string | undefined {
  const result = apply(state, action);
  return result.ok ? result.value.tribes[0]?.food : result.error;
}

describe("what the view says about the events on a unit's hex", () => {
  it("names exactly the moves that the engine takes without an Action", () => {
    const state = matchOf(
      { units: [{ at: "0,0" }, { at: "-1,0" }], action: 0 },
      { events: ["Empty", "Meadows", "Empty"] },
    );
    const accepted = viewFor(state, 1, 0).own.tileChoices.units.flatMap(({ unit, move }) =>
      move.map((to) => ({ from: unit, to })),
    );
    expect(hintsOf(state).freeMoves).toEqual([{ from: "0,0", to: "1,0" }]);
    expect(accepted).toEqual([{ from: "0,0", to: "1,0" }]);
  });

  it("adds as much as the engine gives more on a Plenty hex", () => {
    const tribe: GivenTribe = { units: [{ at: "0,0" }], food: 0, foodLimit: 20 };
    const plenty = matchOf(tribe, { events: ["Empty", "Empty", "Forest"] });
    const plain = matchOf(tribe, { events: ["Empty", "Empty", "Empty"] });
    const forage = { type: "forage", by: 1, receivedAt: 0, at: "0,0" } as const;
    const hunt = { type: "hunt", by: 1, receivedAt: 0, at: "0,0" } as const;
    expect(hintsOf(plenty).plentyExtras).toEqual([{ at: "0,0", forage: 1, hunt: 1 }]);
    expect(hintsOf(plain).plentyExtras).toEqual([]);
    expect([ownFoodAfter(plain, forage), ownFoodAfter(plenty, forage)]).toEqual([3, 4]);
    expect([ownFoodAfter(plain, hunt), ownFoodAfter(plenty, hunt)]).toEqual([1, 2]);
  });

  it("adds 1 to foraging a Plenty hex where the player chooses what the extra is", () => {
    const state = matchOf({ units: [{ at: "-1,0" }] }, { events: ["Empty", "Empty", "Highlands"] });
    expect(hintsOf(state).plentyExtras).toEqual([{ at: "-1,0", forage: 1, hunt: 0 }]);
  });

  it("adds nothing to foraging an exhausted hex or a city's hex", () => {
    const events = ["Empty", "Empty", "Forest"] as const;
    const exhausted = matchOf(
      { units: [{ at: "0,0" }] },
      { events, hexes: [{ at: "0,0", hex: 2, exhaustedBy: 1 }] },
    );
    const city = matchOf(
      { units: [{ at: "0,0" }], settlements: [{ level: "city", at: "0,0" }] },
      { events },
    );
    expect(hintsOf(exhausted).plentyExtras).toEqual([{ at: "0,0", forage: 0, hunt: 1 }]);
    expect(hintsOf(city).plentyExtras).toEqual([{ at: "0,0", forage: 0, hunt: 1 }]);
  });

  it("adds nothing to the hunting of a Human once the tribe is in age 2", () => {
    const state = matchOf(
      { units: [{ at: "0,0" }, { kind: "Leader", at: "1,0" }], age: 2 },
      { events: ["Empty", "Empty", "Forest"] },
    );
    expect(hintsOf(state).plentyExtras).toEqual([{ at: "0,0", forage: 1, hunt: 0 }]);
  });

  it("marks units on Inhospitable and Plenty hexes in another player's turn too", () => {
    const state = matchOf(
      { units: [{ at: "0,0" }, { at: "1,0", isTapped: true }] },
      { events: ["Meadows", "Empty", "Forest"], turn: 2 },
    );
    expect(hintsOf(state)).toEqual({
      freeMoves: [],
      plentyExtras: [{ at: "0,0", forage: 1, hunt: 1 }],
      onInhospitable: ["1,0"],
    });
  });

  it("says nothing about the other player's units", () => {
    const state = matchOf(
      { units: [{ at: "0,0" }, { at: "1,0" }] },
      { events: ["Meadows", "Empty", "Forest"] },
    );
    expect(hintsOf(state, 2)).toEqual(NO_EVENT_HINTS);
  });
});
