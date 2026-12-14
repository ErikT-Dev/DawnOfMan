import type { Seat } from "../shared/Seat";
import type { TrainIntent } from "../shared/TrainIntent";

export type TrainAction = TrainIntent & {
  readonly by: Seat;
};
