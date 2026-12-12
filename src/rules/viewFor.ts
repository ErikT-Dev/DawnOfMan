import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import type { TribeView } from "../shared/TribeView";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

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
    hexes: state.hexes
      .filter((hex) => hex.isFaceUp)
      .map((hex) => ({ at: hex.at, hex: hex.hex, land: hex.land })),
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
