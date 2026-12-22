import type { GameState } from "../../src/rules/GameState.ts";
import type { TimeTally } from "./TimeTally.ts";

export function tallyTurnStart(tally: TimeTally, before: GameState, after: GameState): TimeTally {
  const hasNewTurn = before.round !== after.round || before.turn !== after.turn;
  return hasNewTurn && after.winners === null ? { ...tally, turns: tally.turns + 1 } : tally;
}
