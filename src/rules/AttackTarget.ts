import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

export type AttackTarget = {
  readonly tribe: Tribe;
  readonly defendingUnit: Unit | null;
};
