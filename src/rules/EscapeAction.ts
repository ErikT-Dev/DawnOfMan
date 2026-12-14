import type { EscapeIntent } from "../shared/EscapeIntent";
import type { Seat } from "../shared/Seat";

export type EscapeAction = EscapeIntent & {
  readonly by: Seat;
};
