import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

export type ActingUnit = {
  readonly tribe: Tribe;
  readonly unit: Unit;
};
