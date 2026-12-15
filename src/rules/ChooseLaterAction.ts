import type { ChooseLaterIntent } from "../shared/ChooseLaterIntent";
import type { Seat } from "../shared/Seat";

export type ChooseLaterAction = ChooseLaterIntent & {
  readonly by: Seat;
};
