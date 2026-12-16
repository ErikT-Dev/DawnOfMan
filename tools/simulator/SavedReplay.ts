import type { GameState } from "../../src/rules/GameState.ts";

export type SavedReplay = {
  readonly state: GameState;
  readonly actions: number;
};
