import type { Seat } from "./Seat";
import type { UnitView } from "./UnitView";

export type TribeView = {
  readonly seat: Seat;
  readonly action: number;
  readonly units: ReadonlyArray<UnitView>;
};
