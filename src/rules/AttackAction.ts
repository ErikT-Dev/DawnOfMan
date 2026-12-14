import type { AttackIntent } from "../shared/AttackIntent";
import type { Seat } from "../shared/Seat";

export type AttackAction = AttackIntent & {
  readonly by: Seat;
};
