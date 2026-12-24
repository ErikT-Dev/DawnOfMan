import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import type { CardTally } from "./CardTally.ts";

type StepStates = {
  readonly before: GameState;
  readonly after: GameState;
};

type AgeRise = {
  readonly from: number;
  readonly to: number;
};

function completeCount(state: GameState): number {
  return state.tribes.reduce((total, tribe) => total + tribe.complete.length, 0);
}

function isTaken(action: GameAction): boolean {
  return action.type === "take_card" || action.type === "steal_card";
}

function tribeBefore(before: GameState, tribe: Tribe): Tribe {
  return before.tribes.find(({ seat }) => seat === tribe.seat) ?? tribe;
}

function ageRises({ before, after }: StepStates): ReadonlyArray<AgeRise> {
  return after.tribes
    .map((tribe) => ({ from: tribeBefore(before, tribe).age, to: tribe.age }))
    .filter(({ from, to }) => to > from);
}

function partsUnlockedByAge(action: GameAction, { before, after }: StepStates): number {
  if (action.type !== "master" || action.target.kind !== "age") {
    return 0;
  }
  const actor = after.tribes.find(({ seat }) => seat === action.by);
  return actor === undefined
    ? 0
    : actor.unlocked.length - tribeBefore(before, actor).unlocked.length;
}

export function tallyCardAction(
  tally: CardTally,
  action: GameAction,
  states: StepStates,
): CardTally {
  if (action.type === "leave_match") {
    return tally;
  }
  const { before, after } = states;
  const rises = ageRises(states);
  return {
    cardsTaken: tally.cardsTaken + (isTaken(action) ? 1 : 0),
    techsDiscovered: tally.techsDiscovered + (action.type === "discover" ? action.techs.length : 0),
    cardsCompleted: tally.cardsCompleted + completeCount(after) - completeCount(before),
    agesMastered:
      tally.agesMastered + (action.type === "master" && action.target.kind === "age" ? 1 : 0),
    partsUnlockedByAges: tally.partsUnlockedByAges + partsUnlockedByAge(action, states),
    decksIntoPlay: tally.decksIntoPlay + after.deckInPlay - before.deckInPlay,
    agesSkipped: tally.agesSkipped + rises.filter(({ from, to }) => to - from > 1).length,
    highestAge: Math.max(tally.highestAge, ...rises.map(({ to }) => to)),
  };
}
