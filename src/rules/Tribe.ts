import type { TribeView } from "../shared/TribeView";
import type { Unit } from "./Unit";

export type Tribe = Omit<TribeView, "units" | "upkeepLevel" | "upkeepCost"> & {
  readonly units: ReadonlyArray<Unit>;
  readonly boxTenUses: number;
};
