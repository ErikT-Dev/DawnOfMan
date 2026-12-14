import type { HuntIntent } from "../shared/HuntIntent";
import type { Seat } from "../shared/Seat";

export type HuntAction = HuntIntent & {
  readonly by: Seat;
};
