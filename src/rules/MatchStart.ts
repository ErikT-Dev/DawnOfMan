import type { GameState } from "./GameState";

export type MatchStart = {
  readonly state: GameState;
  readonly turnOrder: ReadonlyArray<number>;
};
