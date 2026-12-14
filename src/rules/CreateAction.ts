import type { CreateIntent } from "../shared/CreateIntent";
import type { Seat } from "../shared/Seat";

export type CreateAction = CreateIntent & {
  readonly by: Seat;
};
