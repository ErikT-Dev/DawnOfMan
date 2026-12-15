import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { CardTally } from "./CardTally.ts";

type StepStates = {
  readonly before: GameState;
  readonly after: GameState;
};

function completeCount(state: GameState): number {
  return state.tribes.reduce((total, tribe) => total + tribe.complete.length, 0);
}

function isTaken(action: GameAction): boolean {
  return action.type === "take_card" || action.type === "steal_card";
}

export function tallyCardAction(
  tally: CardTally,
  action: GameAction,
  { before, after }: StepStates,
): CardTally {
  return {
    cardsTaken: tally.cardsTaken + (isTaken(action) ? 1 : 0),
    techsDiscovered: tally.techsDiscovered + (action.type === "discover" ? action.techs.length : 0),
    cardsCompleted: tally.cardsCompleted + completeCount(after) - completeCount(before),
    agesMastered:
      tally.agesMastered + (action.type === "master" && action.target.kind === "age" ? 1 : 0),
    highestAge: Math.max(tally.highestAge, ...after.tribes.map(({ age }) => age)),
  };
}
