import { actionCountOf } from "./actionCountOf";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

function morning(tribe: Tribe): Tribe {
  const actionCount = actionCountOf(tribe);
  return {
    ...tribe,
    actionCount,
    action: actionCount,
    influence: tribe.influenceCount,
    units: tribe.units.map((unit) => ({ ...unit, movesUsed: 0 })),
  };
}

export function endTurn(state: GameState): GameState {
  const index = state.tribes.findIndex((tribe) => tribe.seat === state.turn);
  const next = state.tribes[index + 1];
  const nextTribe = next ?? state.tribes[0];
  if (nextTribe === undefined) {
    throw new Error("a match has no tribes");
  }
  return {
    ...state,
    round: next === undefined ? state.round + 1 : state.round,
    turn: nextTribe.seat,
    tribes: state.tribes.map((tribe) => (tribe === nextTribe ? morning(tribe) : tribe)),
  };
}
