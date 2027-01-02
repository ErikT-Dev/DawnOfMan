import type { EventCard } from "../shared/EventCard";
import type { HexView } from "../shared/HexView";
import type { Seat } from "../shared/Seat";
import { axialOf } from "./axialOf";
import { clockViewOf } from "./clockViewOf";
import type { GameState } from "./GameState";
import { hasTribeLeft } from "./hasTribeLeft";
import { hexViewOf } from "./hexViewOf";
import { isHexInSight } from "./isHexInSight";
import type { MapHex } from "./MapHex";
import { seasonOf } from "./seasonOf";
import type { SharedView } from "./SharedView";
import { tribeViewOf } from "./tribeViewOf";

function hexViewsInPlaceOrder(
  hexes: ReadonlyArray<MapHex>,
  events: ReadonlyArray<EventCard>,
): ReadonlyArray<HexView> {
  return hexes
    .filter((hex) => hex.isFaceUp || isHexInSight(hexes, hex.at))
    .map((hex) => ({ hex, axial: axialOf(hex.at) }))
    .sort(({ axial: [firstQ, firstR] }, { axial: [secondQ, secondR] }) =>
      firstQ === secondQ ? firstR - secondR : firstQ - secondQ,
    )
    .map(({ hex }) => hexViewOf(hex, events));
}

export function sharedViewOf(
  state: GameState,
  awaySeats: ReadonlyArray<Seat> = [],
): SharedView {
  return {
    round: state.round,
    season: seasonOf(state.round),
    turn: state.turn,
    takenBackCount: state.undoRecord.takenBackCount,
    hexes: hexViewsInPlaceOrder(state.hexes, state.events),
    tribes: state.tribes.map((tribe) => ({
      ...tribeViewOf(tribe, state),
      isAway: awaySeats.includes(tribe.seat) && !hasTribeLeft(tribe),
    })),
    deckInPlay: state.deckInPlay,
    cardsTaken: state.cardsTaken,
    cardRow: [...state.cardRow],
    discards: [...state.discards],
    decksLeft: state.decks.map((deck) => deck.length),
    events: [...state.events],
    eventDeckLeft: state.eventDeck.length,
    winners: state.winners === null ? null : [...state.winners],
    clock: clockViewOf(state),
  };
}
