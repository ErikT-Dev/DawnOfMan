import type { MoveIntent } from "../shared/MoveIntent";
import type { Seat } from "../shared/Seat";

export type MoveAction = MoveIntent & {
  readonly by: Seat;
};
