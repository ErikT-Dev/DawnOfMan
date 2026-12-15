import type { Seat } from "../shared/Seat";
import type { TakeCardIntent } from "../shared/TakeCardIntent";

export type TakeCardAction = TakeCardIntent & {
  readonly by: Seat;
};
