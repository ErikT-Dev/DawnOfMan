import { describe, expect, it } from "vitest";
import { createMatchSetup } from "./createMatchSetup";
import { createStateFromGiven } from "./createStateFromGiven";
import { dealMatch } from "./dealMatch";
import type { GameState } from "./GameState";
import { openHexesAtStart } from "./openHexesAtStart";
import type { PlayerCount } from "./PlayerCount";

function setupWithCalmEvents(players: PlayerCount, seed: number): GameState {
  const { state, openingSeed } = dealMatch(players, seed, 0);
  const { events, eventDeck } = createStateFromGiven({ players, seed });
  return openHexesAtStart({ ...state, events, eventDeck }, openingSeed);
}

describe("createStateFromGiven", () => {
  it("makes the starting setup of 2 players when nothing is given", () => {
    expect(createStateFromGiven({})).toEqual(setupWithCalmEvents(2, 1));
  });

  it("makes the starting setup of the given seed", () => {
    expect(createStateFromGiven({ players: 3, seed: 9 })).toEqual(setupWithCalmEvents(3, 9));
  });

  it("puts 3 Empty event cards in the spots when no events are given", () => {
    const state = createStateFromGiven({});
    expect([state.events, state.eventDeck.length, state.eventDiscards]).toEqual([["Empty", "Empty", "Empty"], 21, []]);
  });

  it("stops the turn's clock and starts the choice's when a choice is given", () => {
    const state = createStateFromGiven({
      turn: 2,
      clockMs: 3000,
      pending: { kind: "lose_unit", by: 2 },
    });
    expect(state).toMatchObject({
      waitingChoice: { kind: "lose_unit", by: 2 },
      turnClock: { usedMs: 3000, runningSince: null },
      choiceClockStartedAt: 0,
    });
  });

  it("uses the given map, and no units for tribes without given units", () => {
    const state = createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 81, faceDown: true },
      ],
    });
    expect(state.hexes).toEqual([
      { at: "0,0", hex: 2, land: "Forest", forage: "Food", extra: "Mushrooms", isFaceUp: true, exhaustedBy: null, isRecovered: false },
      { at: "1,0", hex: 81, land: "Sea", forage: "None", extra: "Waterbody", isFaceUp: false, exhaustedBy: null, isRecovered: false },
    ]);
    expect(state.tribes.map(({ seat, actionCount, action, units }) => [seat, actionCount, action, units])).toEqual([
      [1, 0, 0, []],
      [2, 0, 0, []],
    ]);
  });

  it("keeps the start units on the placeholder island for tribes without given units", () => {
    const state = createStateFromGiven({ players: 4, round: 3, turn: 2, tribes: { 1: { action: 1 } } });
    const start = createMatchSetup(4, 1, 0).state;
    expect([state.round, state.turn]).toEqual([3, 2]);
    expect(state.tribes[0]).toEqual({ ...start.tribes[0], action: 1 });
    expect(state.tribes.slice(1)).toEqual(start.tribes.slice(1));
  });

  it("gives units their kind, moves used and tapping, an untapped Human with no moves used by default", () => {
    const state = createStateFromGiven({
      hexes: [{ at: "0,0", hex: 2 }],
      tribes: {
        2: { units: [{ at: "0,0" }, { kind: "Leader", at: "1,0", movesUsed: 1, isTapped: true }] },
      },
    });
    expect(state.tribes[1]).toMatchObject({
      seat: 2,
      actionCount: 2,
      action: 2,
      units: [
        { kind: "Human", at: "0,0", movesUsed: 0, isTapped: false },
        { kind: "Leader", at: "1,0", movesUsed: 1, isTapped: true },
      ],
    });
  });

  it("takes the given board values, counts from them and keeps the starting values of the rest", () => {
    const state = createStateFromGiven({
      tribes: {
        1: {
          food: 5,
          resources: { Skill: 2, Culture: 1 },
          markedBoxes: [1],
          cards: [{ card: 1, discovered: ["Learning"], mastered: [], chosen: {} }],
          unlocked: ["crossing the sea"],
          strength: 2,
        },
      },
    });
    expect(state.tribes[0]).toMatchObject({
      food: 5,
      foodLimit: 6,
      health: 8,
      resources: { Opportunity: 0, Skill: 2, Culture: 1, Morale: 0, Production: 0, Idea: 0, Birth: 0 },
      markedBoxes: [1],
      cards: [{ card: 1, discovered: ["Learning"], mastered: [], chosen: {} }],
      unlocked: ["crossing the sea"],
      strength: 2,
      strengthInEffect: 2,
      influenceCount: 2,
      influence: 2,
    });
  });

  it("adds a count bonus only while the tribe has what the tech names", () => {
    const band = { card: 104, discovered: ["Band"], mastered: [], chosen: {} };
    const village = { card: 125, discovered: ["Village"], mastered: [], chosen: {} };
    const counts = [2, 3].map((humans) => {
      const units = (["0,0", "1,0", "2,0"] as const).slice(0, humans).map((at) => ({ at }));
      const state = createStateFromGiven({ hexes: [{ at: "0,0", hex: 2 }], tribes: { 1: { units, cards: [band, village] } } });
      return state.tribes.map(({ influenceCount, actionCount }) => [influenceCount, actionCount])[0];
    });
    expect(counts).toEqual([
      [1, 2],
      [2, 3],
    ]);
  });

  it("takes the given card row, discards and events and leaves those cards out of the decks", () => {
    const state = createStateFromGiven({
      cardRow: [4, 7, 9],
      discards: [2, 3],
      events: ["Taiga", "Empty", "Empty"],
      tribes: { 1: { cards: [{ card: 1, discovered: ["Learning"], mastered: [], chosen: {} }] } },
    });
    expect([state.cardRow, state.discards, state.events]).toEqual([
      [4, 7, 9],
      [2, 3],
      ["Taiga", "Empty", "Empty"],
    ]);
    expect(state.decks.flat().filter((card) => [1, 2, 3, 4, 7, 9].includes(card))).toEqual([]);
    expect(state.decks.flat()).toHaveLength(146);
    expect(state.eventDeck).toHaveLength(21);
    expect(state.eventDeck.filter((card) => card === "Empty")).toHaveLength(3);
    expect(state.eventDeck).not.toContain("Taiga");
  });

  it("refills the dealt card row from the deck in play when a given tribe holds one of its cards", () => {
    const start = createMatchSetup(2, 1, 0).state;
    const [held, ...kept] = start.cardRow;
    const state = createStateFromGiven({ tribes: { 2: { cards: [{ card: held ?? 0, discovered: [], mastered: [], chosen: {} }] } } });
    expect(state.cardRow).toEqual([...kept, start.decks[0]?.[0]]);
    expect(state.decks[0]).toEqual(start.decks[0]?.slice(1));
  });

  it("refuses a held card with a tech it does not have, a card given twice and an event card given too often", () => {
    expect(() => createStateFromGiven({ tribes: { 1: { cards: [{ card: 1, discovered: ["Spear"], mastered: [], chosen: {} }] } } })).toThrow(
      /card 1/u,
    );
    expect(() => createStateFromGiven({ tribes: { 1: { cards: [{ card: 153, discovered: [], mastered: [], chosen: {} }] } } })).toThrow(
      /card 153/u,
    );
    expect(() => createStateFromGiven({ cardRow: [4, 7, 9], discards: [4] })).toThrow(/card 4/u);
    expect(() => createStateFromGiven({ events: ["Taiga", "Taiga", "Empty"] })).toThrow(/Taiga/u);
  });

  it("refuses a hex number that is not in the hex data", () => {
    expect(() => createStateFromGiven({ hexes: [{ at: "0,0", hex: 85 }] })).toThrow(/hex 85/u);
  });

  it("refuses a tribe or turn for a seat that is not in the match", () => {
    expect(() => createStateFromGiven({ tribes: { 3: {} } })).toThrow(/seat 3/u);
    expect(() => createStateFromGiven({ turn: 4 })).toThrow(/seat 4/u);
  });
  it("starts the turn's clock with the given time used, the given bank being what is left of it", () => {
    const state = createStateFromGiven({ round: 2, clockMs: 100_000, tribes: { 1: { timeBankMs: 800_000 } } });
    expect(state.turnClock).toEqual({ usedMs: 100_000, runningSince: 0 });
    expect(state.tribes.map((tribe) => tribe.timeBankMs)).toEqual([800_000, 900_000]);
  });
});
