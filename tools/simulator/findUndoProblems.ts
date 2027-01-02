import type { GameState } from "../../src/rules/GameState.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { isSameData } from "./isSameData.ts";
import type { TurnMoment } from "./TurnMoment.ts";

type Comparison = {
  readonly name: string;
  readonly expected: unknown;
  readonly found: unknown;
};

function withoutClocksOrdersAndCount(state: GameState): unknown {
  return {
    ...state,
    turnClock: null,
    turnFreeAgainMs: 0,
    timedOutSeats: [],
    choiceClockStartedAt: null,
    choiceClockUsedMs: 0,
    closedAt: null,
    undoRecord: null,
    tribes: state.tribes.map((tribe) => ({ ...tribe, pieceOrder: [], timeBankMs: 0 })),
  };
}

function clocksOf(state: GameState): unknown {
  return [
    state.turnClock,
    state.turnFreeAgainMs,
    state.timedOutSeats,
    state.choiceClockStartedAt,
    state.choiceClockUsedMs,
    state.closedAt,
    state.tribes.map(({ timeBankMs }) => timeBankMs),
  ];
}

function orderLeftOf({ pieceOrder }: Tribe, later: Tribe | undefined): ReadonlyArray<number> {
  const ids = [...(later?.units ?? []), ...(later?.settlements ?? [])].map(({ id }) => id);
  return pieceOrder.filter((id) => ids.includes(id));
}

function othersOf({ tribes, turn }: GameState): ReadonlyArray<Tribe> {
  return tribes.filter(({ seat }) => seat !== turn);
}

function faceUpPlacesOf({ hexes }: GameState): ReadonlyArray<string> {
  return hexes.filter(({ isFaceUp }) => isFaceUp).map(({ at }) => at);
}

function cardsOf(state: GameState): unknown {
  return [
    state.decks,
    state.deckInPlay,
    state.cardRow,
    state.discards,
    state.cardsTaken,
    state.events,
    state.eventDeck,
    state.eventDiscards,
  ];
}

function differencesIn(
  id: string,
  type: TurnMoment["type"],
  comparisons: ReadonlyArray<Comparison>,
): ReadonlyArray<InvariantFinding> {
  return comparisons
    .filter(({ expected, found }) => !isSameData(expected, found))
    .map(({ name }) => ({ id, problem: `an Undo of ${type} changed ${name}` }));
}

export function findUndoProblems(
  takenBack: TurnMoment | undefined,
  before: GameState,
  after: GameState,
): ReadonlyArray<InvariantFinding> {
  if (takenBack === undefined) {
    return [
      { id: "undo-puts-everything-back", problem: "an Undo was accepted with no action to undo" },
    ];
  }
  return [
    ...differencesIn("undo-puts-everything-back", takenBack.type, [
      {
        name: "the match into another one than before the action",
        expected: withoutClocksOrdersAndCount(takenBack.before),
        found: withoutClocksOrdersAndCount(after),
      },
      { name: "a clock", expected: clocksOf(before), found: clocksOf(after) },
      {
        name: "a player's order",
        expected: before.tribes.map((tribe, index) => orderLeftOf(tribe, after.tribes[index])),
        found: after.tribes.map(({ pieceOrder }) => pieceOrder),
      },
      {
        name: "the count of actions taken back by other than 1",
        expected: before.undoRecord.takenBackCount + 1,
        found: after.undoRecord.takenBackCount,
      },
    ]),
    ...differencesIn("undo-takes-back-nothing-known", takenBack.type, [
      {
        name: "which hexes are face up",
        expected: faceUpPlacesOf(before),
        found: faceUpPlacesOf(after),
      },
      { name: "the cards", expected: cardsOf(before), found: cardsOf(after) },
      { name: "another tribe", expected: othersOf(before), found: othersOf(after) },
      {
        name: "the turn or the round",
        expected: [before.turn, before.round],
        found: [after.turn, after.round],
      },
    ]),
  ];
}
