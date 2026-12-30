import type { ReasonCode } from "../shared/ReasonCode";
import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";

export function findTurnRejection(state: GameState, seat: Seat): ReasonCode | undefined {
  if (state.turn !== seat) {
    return "not_your_turn";
  }
  return state.waitingChoice === null && state.scouting === null ? undefined : "choice_waiting";
}
