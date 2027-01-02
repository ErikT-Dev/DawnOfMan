import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import { isSameInSave } from "./isSameInSave";
import type { Tribe } from "./Tribe";
import type { UndoStopReason } from "./UndoStopReason";

function faceDownCountOf({ hexes }: GameState): number {
  return hexes.filter((hex) => !hex.isFaceUp).length;
}

function cardsAndSeedsOf(state: GameState): ReadonlyArray<unknown> {
  return [
    state.decks,
    state.deckInPlay,
    state.cardRow,
    state.discards,
    state.cardsTaken,
    state.events,
    state.eventDeck,
    state.eventDiscards,
    state.eventShuffleSeed,
    state.randomChoiceSeed,
  ];
}

function isSomethingRevealed(before: GameState, after: GameState): boolean {
  return (
    faceDownCountOf(after) < faceDownCountOf(before) ||
    !isSameInSave(cardsAndSeedsOf(before), cardsAndSeedsOf(after))
  );
}

function othersOf({ tribes, turn }: GameState): ReadonlyArray<Tribe> {
  return tribes
    .filter(({ seat }) => seat !== turn)
    .map((tribe) => ({ ...tribe, pieceOrder: [], timeBankMs: 0 }));
}

function isAnotherPlayerInvolved(before: GameState, after: GameState): boolean {
  const choices = [after.waitingChoice, ...after.queuedChoices];
  return (
    choices.some((choice) => choice !== null && choice.by !== after.turn) ||
    !isSameInSave(othersOf(before), othersOf(after))
  );
}

export function undoStopReasonOf(
  before: GameState,
  after: GameState,
  type: GameAction["type"],
): UndoStopReason | null {
  if (isSomethingRevealed(before, after)) {
    return "undo_revealed";
  }
  return type === "attack" || isAnotherPlayerInvolved(before, after) ? "undo_other_player" : null;
}
