import { describe, expect, it } from "vitest";
import { createMatch } from "../../src/rules/createMatch.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { viewFor } from "../../src/rules/viewFor.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import { findLeaks } from "./findLeaks.ts";
import { findShownOrderProblems } from "./findShownOrderProblems.ts";
import { findStateProblems } from "./findStateProblems.ts";

function idsOf(findings: ReadonlyArray<{ readonly id: string }>): ReadonlyArray<string> {
  return findings.map(({ id }) => id);
}

function leaksToSeatOne(state: GameState, view: PlayerView): ReadonlyArray<string> {
  return findLeaks(
    { type: "view", protocolVersion: 1, serverTime: 0, view },
    { state, seat: 1, seed: 77, otherTokens: [] },
  ).map(({ problem }) => problem);
}

describe("the simulator's checks of a tribe's order", () => {
  it("find an order that leaves a piece out, names one twice or names one that is gone", () => {
    const state = createMatch(2, 1, 0).state;
    const ordersOfFirstTribe = [[1], [1, 1], [1, 2, 3], [2, 1]].map((pieceOrder) => ({
      ...state,
      tribes: state.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, pieceOrder } : tribe)),
    }));
    expect(ordersOfFirstTribe.map((broken) => idsOf(findStateProblems(broken)))).toEqual([
      ["order-holds-every-piece"],
      ["order-holds-every-piece"],
      ["order-holds-every-piece"],
      [],
    ]);
  });

  it("find a view that shows another player's order, a piece's number or the pieces as their player ordered them", () => {
    const { state } = createMatch(2, 1, 0);
    const first = viewFor(state, 1, 0);
    const second = viewFor(state, 2, 0);
    const numbered = first.tribes.map((tribe) => ({
      ...tribe,
      pieceOrder: [2, 1],
      units: tribe.units.map((unit, index) => ({ ...unit, id: index + 1 })),
    }));
    expect(leaksToSeatOne(state, first)).toEqual([]);
    expect(leaksToSeatOne(state, { ...first, own: second.own })).toEqual([
      "a view message to seat 1 holds another player's order of units and settlements",
    ]);
    expect(leaksToSeatOne(state, { ...first, tribes: numbered })).toEqual([
      "a view message to seat 1 holds the field pieceOrder of a tribe",
      "a view message to seat 1 holds the number of a tribe's piece",
    ]);

    const reordered = first.tribes.map((tribe) => ({
      ...tribe,
      units: [...tribe.units].reverse(),
    }));
    expect(findShownOrderProblems(state, new Map([[1, first]]))).toEqual([]);
    expect(
      idsOf(findShownOrderProblems(state, new Map([[1, { ...first, tribes: reordered }]]))),
    ).toEqual(["views-hide-hidden-information", "views-hide-hidden-information"]);
  });
});
