import type { Seat } from "./Seat";

export type LoseUnitChoice = {
  readonly kind: "lose_unit";
  readonly by: Seat;
};
