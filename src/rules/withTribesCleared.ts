import type { Seat } from "../shared/Seat";
import { ageOfCompleteCards } from "./ageOfCompleteCards";
import { fullResourcePool } from "./fullResourcePool";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

function clearedTribe(tribe: Tribe): Tribe {
  return {
    ...tribe,
    units: [],
    settlements: [],
    pieceOrder: [],
    cards: [],
    complete: [],
    age: ageOfCompleteCards([]),
    food: 0,
    resources: fullResourcePool({}),
    actionCount: 0,
    action: 0,
    influenceCount: 0,
    influence: 0,
    unspentInfluence: 0,
    strength: 0,
    strengthInEffect: 0,
  };
}

export function withTribesCleared(state: GameState, seats: ReadonlyArray<Seat>): GameState {
  const discarded = state.tribes
    .filter(({ seat }) => seats.includes(seat))
    .flatMap(({ cards, complete }) => [...cards, ...complete].map(({ card }) => card));
  return {
    ...state,
    tribes: state.tribes.map((tribe) => (seats.includes(tribe.seat) ? clearedTribe(tribe) : tribe)),
    discards: [...state.discards, ...discarded],
  };
}
