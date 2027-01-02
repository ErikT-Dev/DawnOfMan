import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { hasTurnPassed } from "../../src/rules/hasTurnPassed.ts";
import type { TurnMoment } from "./TurnMoment.ts";

const TYPES_THAT_ARE_NO_STEP: ReadonlyArray<GameAction["type"]> = [
  "change_order",
  "close_match",
  "continue_match",
  "leave_match",
];

export function turnMomentsAfter(
  moments: ReadonlyArray<TurnMoment>,
  { type }: GameAction,
  { before, after }: { readonly before: GameState; readonly after: GameState },
): ReadonlyArray<TurnMoment> {
  if (after.winners !== null || hasTurnPassed(before, after)) {
    return [];
  }
  if (type === "undo") {
    return moments.slice(0, -1);
  }
  const isPartOfTheActionBefore = before.waitingChoice !== null || before.scouting !== null;
  return isPartOfTheActionBefore || TYPES_THAT_ARE_NO_STEP.includes(type)
    ? moments
    : [...moments, { type, before }];
}
