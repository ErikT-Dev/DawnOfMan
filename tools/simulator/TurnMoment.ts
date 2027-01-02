import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";

export type TurnMoment = {
  readonly type: GameAction["type"];
  readonly before: GameState;
};
