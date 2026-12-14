import type { ExhaustIntent } from "../shared/ExhaustIntent";
import type { Seat } from "../shared/Seat";

export type ExhaustAction = ExhaustIntent & {
  readonly by: Seat;
};
