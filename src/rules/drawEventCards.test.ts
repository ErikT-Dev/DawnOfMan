import { describe, expect, it } from "vitest";
import type { EventCard } from "../shared/EventCard";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";

const HEXES = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "-1,0", hex: 16 },
  { at: "6,0", hex: 63 },
  { at: "7,0", hex: 61 },
] as const;

function lastTurnOfSummer(seed: number, eventDeck: ReadonlyArray<EventCard>): GameState {
  return createStateFromGiven({
    seed,
    round: 1,
    turn: 2,
    hexes: HEXES,
    events: ["Taiga", "Berries", "Empty"],
    eventDeck,
    tribes: {
      1: { units: [{ at: "0,0" }, { at: "-1,0" }], food: 6 },
      2: { units: [{ at: "6,0" }, { at: "7,0" }], food: 6 },
    },
  });
}

function winterOf(state: GameState): GameState {
  const result = apply(state, { type: "end_turn", by: 2, receivedAt: 0 });
  if (!result.ok) {
    throw new Error(result.error);
  }
  return result.value;
}

describe("the winter event draw", () => {
  it("reshuffles the discarded event cards when the deck runs out during the draw", () => {
    const winter = winterOf(lastTurnOfSummer(1, ["Forest"]));
    expect(winter.events[0]).toBe("Forest");
    expect(winter.events.slice(1)).not.toContain("Forest");
    expect([winter.events.length, winter.eventDeck.length, winter.eventDiscards.length]).toEqual([3, 21, 0]);
  });

  it("can draw an event discarded at the start of this winter round right after a reshuffle", () => {
    const decks = [1, 2, 3, 4, 5, 6, 7, 8].map((seed) => winterOf(lastTurnOfSummer(seed, [])));
    const drawnAgain = decks.flatMap((winter) => winter.events.filter((card) => card === "Taiga"));
    expect(drawnAgain.length).toBeGreaterThan(0);
  });

  it("shuffles the new event deck with the match's random numbers", () => {
    const [first, second, again] = [1, 2, 1].map((seed) => winterOf(lastTurnOfSummer(seed, [])));
    expect(first?.eventDeck).toEqual(again?.eventDeck);
    expect(first?.eventDeck).not.toEqual(second?.eventDeck);
  });

  it("keeps the given event deck and puts the other event cards in the discards", () => {
    const state = lastTurnOfSummer(1, ["Forest", "Nuts"]);
    expect([state.eventDeck, state.eventDiscards.length]).toEqual([["Forest", "Nuts"], 19]);
  });
});

describe("the Inhospitable event at the end of the turn", () => {
  it("waits for the player to lose a unit when the Health loss reaches 0", () => {
    const state = createStateFromGiven({
      hexes: HEXES,
      events: ["Meadows", "Empty", "Empty"],
      tribes: {
        1: { units: [{ at: "1,0" }, { at: "0,0" }], food: 6, health: 2 },
        2: { units: [{ at: "6,0" }, { at: "7,0" }], food: 6 },
      },
    });
    const result = apply(state, { type: "end_turn", by: 1, receivedAt: 0 });
    expect(result.ok ? result.value.waitingChoice : result).toEqual({ kind: "lose_unit", by: 1 });
  });
});
