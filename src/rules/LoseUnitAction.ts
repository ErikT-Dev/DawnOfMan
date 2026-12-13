import type { LoseUnitIntent } from "../shared/LoseUnitIntent";
import type { Seat } from "../shared/Seat";

export type LoseUnitAction = LoseUnitIntent & {
  readonly by: Seat;
};
