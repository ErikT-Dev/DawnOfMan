import type { PayIntent } from "../shared/PayIntent";
import type { Seat } from "../shared/Seat";

export type PayAction = PayIntent & {
  readonly by: Seat;
};
