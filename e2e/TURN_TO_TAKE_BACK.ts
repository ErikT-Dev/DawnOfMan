import { apply } from "../src/rules/apply";
import type { GameState } from "../src/rules/GameState";
import { viewFor } from "../src/rules/viewFor";
import type { GameIntent } from "../src/shared/GameIntent";
import type { MatchMoment } from "./MatchMoment";
import { unitThatCan } from "./unitThatCan";

const MOST_BOT_STEPS = 600;

function isStartOfTurn({ undoRecord, waitingChoice, scouting }: GameState): boolean {
  return (
    undoRecord.steps.length === 0 &&
    undoRecord.stopReason === null &&
    undoRecord.takenBackCount === 0 &&
    waitingChoice === null &&
    scouting === null
  );
}

function canTakeBackAfter(state: GameState, intent: GameIntent): GameState | null {
  const result = apply(state, { ...intent, by: state.turn, receivedAt: Date.now() });
  const isStep =
    result.ok &&
    result.value.waitingChoice === null &&
    result.value.undoRecord.steps.length === state.undoRecord.steps.length + 1;
  return isStep ? result.value : null;
}

function canTakeBackEveryMove(state: GameState): boolean {
  const view = viewFor(state, state.turn, 0);
  const from = unitThatCan(view, "move")?.at;
  const tiles = view.own.tileChoices.units.find(({ unit }) => unit === from)?.move ?? [];
  return (
    from !== undefined &&
    tiles.length > 0 &&
    tiles.every((to) => canTakeBackAfter(state, { type: "move", from, to }) !== null)
  );
}

function isTurnToTakeBack(state: GameState): boolean {
  const at = unitThatCan(viewFor(state, state.turn, 0), "forage")?.at;
  const foraged = at === undefined ? null : canTakeBackAfter(state, { type: "forage", at });
  return foraged !== null && canTakeBackEveryMove(state) && canTakeBackEveryMove(foraged);
}

export const TURN_TO_TAKE_BACK: MatchMoment<true> = {
  find: ({ before: { state } }) => (isStartOfTurn(state) && isTurnToTakeBack(state) ? true : null),
  staysPossible: () => true,
  mostSteps: MOST_BOT_STEPS,
};
