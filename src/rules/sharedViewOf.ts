import type { HexView } from "../shared/HexView";
import { axialOf } from "./axialOf";
import type { GameState } from "./GameState";
import { hexViewOf } from "./hexViewOf";
import type { MapHex } from "./MapHex";
import { seasonOf } from "./seasonOf";
import type { SharedView } from "./SharedView";
import { tribeViewOf } from "./tribeViewOf";

function hexViewsInPlaceOrder(hexes: ReadonlyArray<MapHex>): ReadonlyArray<HexView> {
  return hexes
    .map((hex) => ({ hex, axial: axialOf(hex.at) }))
    .sort(({ axial: [firstQ, firstR] }, { axial: [secondQ, secondR] }) =>
      firstQ === secondQ ? firstR - secondR : firstQ - secondQ,
    )
    .map(({ hex }) => hexViewOf(hex));
}

export function sharedViewOf(state: GameState): SharedView {
  return {
    round: state.round,
    season: seasonOf(state.round),
    turn: state.turn,
    hexes: hexViewsInPlaceOrder(state.hexes),
    tribes: state.tribes.map(tribeViewOf),
    deckInPlay: state.deckInPlay,
    cardsTaken: state.cardsTaken,
    cardRow: [...state.cardRow],
    discards: [...state.discards],
    decksLeft: state.decks.map((deck) => deck.length),
    events: [...state.events],
    eventDeckLeft: state.eventDeck.length,
    winners: state.winners === null ? null : [...state.winners],
  };
}
