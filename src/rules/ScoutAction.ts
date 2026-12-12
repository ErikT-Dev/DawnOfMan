import type { ScoutIntent } from "../shared/ScoutIntent";
import type { Seat } from "../shared/Seat";

export type ScoutAction = ScoutIntent & {
  readonly by: Seat;
};
