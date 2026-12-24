import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";

export function withDeparturesNoted(
  state: GameState,
  seats: ReadonlyArray<Seat>,
  leftAt: number,
): GameState {
  return {
    ...state,
    tribes: state.tribes.map((tribe) =>
      seats.includes(tribe.seat)
        ? {
            ...tribe,
            departure: {
              round: state.round,
              leftAt,
              units: tribe.units,
              settlements: tribe.settlements,
              influenceCount: tribe.influenceCount,
              strength: tribe.strength,
              age: tribe.age,
              completeCards: tribe.complete.length,
            },
          }
        : tribe,
    ),
  };
}
