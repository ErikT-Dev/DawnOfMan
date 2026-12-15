import type { Seat } from "../shared/Seat";
import type { StealCardIntent } from "../shared/StealCardIntent";

export type StealCardAction = StealCardIntent & {
  readonly by: Seat;
};
