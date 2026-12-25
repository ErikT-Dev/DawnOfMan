import { beginMorning } from "./beginMorning";
import { drawEventCards } from "./drawEventCards";
import type { GameState } from "./GameState";
import { hasTribeLeft } from "./hasTribeLeft";
import { seasonOf } from "./seasonOf";
import { winnersOf } from "./winnersOf";

function isLastDeckEmpty(state: GameState): boolean {
  const lastAge = state.decks.length - 1;
  return state.deckInPlay === lastAge && (state.decks[lastAge] ?? []).length === 0;
}

export function passTurn(state: GameState): GameState {
  const index = state.tribes.findIndex((tribe) => tribe.seat === state.turn);
  const stillIn = state.tribes.filter((tribe) => !hasTribeLeft(tribe));
  const next = state.tribes.slice(index + 1).find((tribe) => !hasTribeLeft(tribe));
  const nextTribe = next ?? stillIn[0];
  if (nextTribe === undefined) {
    throw new Error("a match has no tribes left");
  }
  const round = next === undefined ? state.round + 1 : state.round;
  const isWinterStarting = round !== state.round && seasonOf(round) === "winter";
  const turnPassed = {
    ...state,
    tribes: state.tribes.map((tribe) =>
      tribe.seat === state.turn
        ? {
            ...tribe,
            tradedWith: [],
            abilitiesUsed: [],
            turnMoves: [],
            turnHunts: 0,
            freeMovesUsed: 0,
            isEasyGoingMoveUsed: false,
            settlementBirthHex: null,
          }
        : tribe,
    ),
    hexes: state.hexes.map((hex) => (hex.isRecovered ? { ...hex, isRecovered: false } : hex)),
    round,
    turn: nextTribe.seat,
  };
  if (round !== state.round && isLastDeckEmpty(state)) {
    return { ...turnPassed, round: state.round, turn: state.turn, winners: winnersOf(stillIn) };
  }
  return beginMorning(isWinterStarting ? drawEventCards(turnPassed) : turnPassed);
}
