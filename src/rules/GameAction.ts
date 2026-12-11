import type { GameIntent } from "../shared/GameIntent";
import type { Seat } from "../shared/Seat";

export type GameAction = GameIntent & {
  readonly by: Seat;
};
