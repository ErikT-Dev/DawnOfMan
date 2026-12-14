import type { ForageIntent } from "../shared/ForageIntent";
import type { Seat } from "../shared/Seat";

export type ForageAction = ForageIntent & {
  readonly by: Seat;
};
