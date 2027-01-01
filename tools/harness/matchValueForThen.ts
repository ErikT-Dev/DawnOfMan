import type { GameState } from "../../src/rules/GameState.ts";
import type { MapHex } from "../../src/rules/MapHex.ts";
import { ownPiecesOf } from "../../src/rules/ownPiecesOf.ts";
import { seatTribeOf } from "../../src/rules/seatTribeOf.ts";
import type { WaitingChoice } from "../../src/shared/WaitingChoice.ts";
import { decksForThen } from "./decksForThen.ts";
import { hexesForThen } from "./hexesForThen.ts";
import { liveTribeViewsOf } from "./liveTribeViewsOf.ts";
import { tribesForThen } from "./tribesForThen.ts";

function mapHexForThen(hex: MapHex): Readonly<Record<string, unknown>> {
  return {
    at: hex.at,
    face_down: !hex.isFaceUp,
    hex: hex.hex,
    land: hex.land,
    forage: hex.forage,
    exhausted_by: hex.exhaustedBy ?? "none",
    recovered: hex.isRecovered,
  };
}

function pendingForThen(choice: WaitingChoice | null): unknown {
  return choice === null ? "none" : { kind: choice.kind, by: choice.by };
}

function stateValuesForThen(state: GameState): Readonly<Record<string, unknown>> {
  return {
    round: state.round,
    turn: state.turn,
    face_up_hexes: state.hexes.filter((hex) => hex.isFaceUp).length,
    pending: pendingForThen(state.waitingChoice),
    deck_in_play: state.deckInPlay,
    cards_taken: state.cardsTaken,
    card_row: state.cardRow,
    discards: state.discards,
    events: state.events,
    event_deck: state.eventDeck,
    game_over: state.winners !== null,
    winners: state.winners ?? [],
  };
}

export function matchValueForThen(
  state: GameState,
  now: number,
  field: string,
  expected: unknown,
): unknown {
  switch (field) {
    case "tribes":
      return tribesForThen(
        liveTribeViewsOf(state, now),
        (seat) => ownPiecesOf(seatTribeOf(state, seat)),
        expected,
      );
    case "hexes":
      return hexesForThen(state.hexes, expected, mapHexForThen);
    case "decks":
      return decksForThen(state.decks, expected);
    default: {
      const values = stateValuesForThen(state);
      if (!(field in values)) {
        throw new Error(`no driver handles then ${field} of a match yet`);
      }
      return values[field];
    }
  }
}
