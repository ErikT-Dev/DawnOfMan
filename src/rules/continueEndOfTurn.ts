import { applyHealthAtZero } from "./applyHealthAtZero";
import { drawEventCards } from "./drawEventCards";
import { eventGainsOf } from "./eventGainsOf";
import { forageCityHex } from "./forageCityHex";
import { gainFoodOnEasyGoingHexes } from "./gainFoodOnEasyGoingHexes";
import { gainVillageCraft } from "./gainVillageCraft";
import { gainWhatFits } from "./gainWhatFits";
import { loseHealthOnInhospitableHexes } from "./loseHealthOnInhospitableHexes";
import { pastTenseGainsOf } from "./pastTenseGainsOf";
import { beginMorning } from "./beginMorning";
import type { EndOfTurnStep } from "./EndOfTurnStep";
import { FOOD_PER_UNIT } from "../shared/FOOD_PER_UNIT";
import type { GameState } from "./GameState";
import { payFood } from "./payFood";
import { payUpkeepPayment } from "./payUpkeepPayment";
import { seasonOf } from "./seasonOf";
import type { Tribe } from "./Tribe";
import { upkeepStepsOf } from "./upkeepStepsOf";
import { winnersOf } from "./winnersOf";

function fedTribe(tribe: Tribe): Tribe {
  const cost = tribe.units.length * FOOD_PER_UNIT;
  const fed = payFood(tribe, cost);
  return tribe.food < cost ? gainWhatFits(fed, eventGainsOf(tribe, "starved")) : fed;
}

function runEndOfTurnStep(
  tribe: Tribe,
  step: Exclude<EndOfTurnStep, "upkeep">,
  state: GameState,
): Tribe {
  switch (step) {
    case "city_and_past_tense":
      return gainVillageCraft(
        gainWhatFits(forageCityHex(tribe, state), pastTenseGainsOf(tribe, state.hexes)),
      );
    case "upkeep_Food":
      return payUpkeepPayment(tribe, "Food");
    case "upkeep_Culture":
      return payUpkeepPayment(tribe, "Culture");
    case "upkeep_Opportunity":
      return payUpkeepPayment(tribe, "Opportunity");
    case "untap_units":
      return { ...tribe, units: tribe.units.map((unit) => ({ ...unit, isTapped: false })) };
    case "feeding":
      return fedTribe(tribe);
    case "events":
      return gainFoodOnEasyGoingHexes(loseHealthOnInhospitableHexes(tribe, state), state);
    case "unspent_influence":
      return { ...tribe, unspentInfluence: tribe.influence };
  }
}

function tribeOnTurn(state: GameState): Tribe {
  const tribe = state.tribes.find((candidate) => candidate.seat === state.turn);
  if (tribe === undefined) {
    throw new Error(`seat ${String(state.turn)} has no tribe`);
  }
  return tribe;
}

function isLastDeckEmpty(state: GameState): boolean {
  const lastAge = state.decks.length - 1;
  return state.deckInPlay === lastAge && (state.decks[lastAge] ?? []).length === 0;
}

function passTurn(state: GameState): GameState {
  const index = state.tribes.findIndex((tribe) => tribe.seat === state.turn);
  const next = state.tribes[index + 1];
  const nextTribe = next ?? state.tribes[0];
  if (nextTribe === undefined) {
    throw new Error("a match has no tribes");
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
    return { ...turnPassed, round: state.round, turn: state.turn, winners: winnersOf(state.tribes) };
  }
  return beginMorning(isWinterStarting ? drawEventCards(turnPassed) : turnPassed);
}

export function continueEndOfTurn(
  state: GameState,
  steps: ReadonlyArray<EndOfTurnStep>,
): GameState {
  const [step, ...stepsLeft] = steps;
  if (step === undefined) {
    return passTurn({ ...state, endOfTurnStepsLeft: null });
  }
  if (step === "upkeep") {
    return continueEndOfTurn(state, [...upkeepStepsOf(tribeOnTurn(state)), ...stepsLeft]);
  }
  const tribes = state.tribes.map((tribe) =>
    tribe.seat === state.turn ? runEndOfTurnStep(tribe, step, state) : tribe,
  );
  const checked = applyHealthAtZero({ ...state, tribes }, state.turn);
  return checked.waitingChoice === null
    ? continueEndOfTurn(checked, stepsLeft)
    : { ...checked, endOfTurnStepsLeft: stepsLeft };
}
