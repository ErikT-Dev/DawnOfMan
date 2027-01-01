import type { ChangeOrderIntent } from "../shared/ChangeOrderIntent";
import type { Seat } from "../shared/Seat";

export type ChangeOrderAction = ChangeOrderIntent & {
  readonly by: Seat;
};
