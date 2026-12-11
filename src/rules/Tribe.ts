import type { Seat } from "../shared/Seat";
import type { Unit } from "./Unit";

export type Tribe = {
  readonly seat: Seat;
  readonly action: number;
  readonly units: ReadonlyArray<Unit>;
};
