import type { GameIntent } from "../shared/GameIntent";
import type { Seat } from "../shared/Seat";

export type PlayerAction = GameIntent & {
  readonly by: Seat;
  readonly receivedAt: number;
};
