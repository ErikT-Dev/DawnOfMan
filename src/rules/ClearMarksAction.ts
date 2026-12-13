import type { ClearMarksIntent } from "../shared/ClearMarksIntent";
import type { Seat } from "../shared/Seat";

export type ClearMarksAction = ClearMarksIntent & {
  readonly by: Seat;
};
