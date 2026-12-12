import type { GameState } from "../../src/rules/GameState.ts";
import type { Seat } from "../../src/shared/Seat.ts";

export type HiddenFromSeat = {
  readonly state: GameState;
  readonly seat: Seat;
  readonly seed: number;
  readonly otherTokens: ReadonlyArray<string>;
};
