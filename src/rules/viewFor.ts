import type { HexView } from "../shared/HexView";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import type { TribeView } from "../shared/TribeView";
import type { GameState } from "./GameState";
import type { MapHex } from "./MapHex";
import type { Tribe } from "./Tribe";
import { comparePlaces } from "./comparePlaces";

function hexViewOf(hex: MapHex): HexView {
  return hex.isFaceUp
    ? { kind: "face_up", at: hex.at, hex: hex.hex, land: hex.land, forage: hex.forage }
    : { kind: "face_down", at: hex.at };
}

function tribeViewOf(tribe: Tribe): TribeView {
  return {
    seat: tribe.seat,
    units: tribe.units.map(({ kind, at, movesUsed, isTapped }) => ({
      kind,
      at,
      movesUsed,
      isTapped,
    })),
    food: tribe.food,
    foodLimit: tribe.foodLimit,
    health: tribe.health,
    healthLimit: tribe.healthLimit,
    resources: { ...tribe.resources },
    resourceLimit: tribe.resourceLimit,
    actionCount: tribe.actionCount,
    action: tribe.action,
    influenceCount: tribe.influenceCount,
    influence: tribe.influence,
    strength: tribe.strength,
    strengthInEffect: tribe.strengthInEffect,
    upkeepLevel: tribe.upkeepLevel,
    experience: tribe.experience,
    markedBoxes: [...tribe.markedBoxes],
    craft: tribe.craft,
    exhaustionCounters: tribe.exhaustionCounters,
    victoryPoints: tribe.victoryPoints,
    age: tribe.age,
    homeTerrain: tribe.homeTerrain,
    cards: tribe.cards.map(({ card, discovered }) => ({ card, discovered: [...discovered] })),
    unlocked: [...tribe.unlocked],
  };
}

export function viewFor(state: GameState, seat: Seat, stateVersion: number): PlayerView {
  return {
    seat,
    stateVersion,
    round: state.round,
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
  };
}
