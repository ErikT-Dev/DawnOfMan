import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import { comparePlaces } from "./comparePlaces";
import { gatheringOptionsOf } from "./gatheringOptionsOf";
import { hexViewOf } from "./hexViewOf";
import { seasonOf } from "./seasonOf";
import { tribeViewOf } from "./tribeViewOf";

export function viewFor(state: GameState, seat: Seat, stateVersion: number): PlayerView {
  const viewer = state.tribes.find((tribe) => tribe.seat === seat);
  return {
    seat,
    stateVersion,
    round: state.round,
    season: seasonOf(state.round),
    turn: state.turn,
    hexes: [...state.hexes].sort((first, second) => comparePlaces(first.at, second.at)).map(hexViewOf),
    tribes: state.tribes.map(tribeViewOf),
    deckInPlay: state.deckInPlay,
    cardsTaken: state.cardsTaken,
    cardRow: [...state.cardRow],
    discards: [...state.discards],
    decksLeft: state.decks.map((deck) => deck.length),
    events: [...state.events],
    eventDeckLeft: state.eventDeck.length,
    gatheringOptions: viewer === undefined ? [] : gatheringOptionsOf(viewer, state.tribes),
    waitingChoice: state.waitingChoice,
  };
}
