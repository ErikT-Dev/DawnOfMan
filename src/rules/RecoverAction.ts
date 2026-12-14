import type { RecoverIntent } from "../shared/RecoverIntent";
import type { Seat } from "../shared/Seat";

export type RecoverAction = RecoverIntent & {
  readonly by: Seat;
};
