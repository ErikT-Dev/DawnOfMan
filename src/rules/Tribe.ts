import type { TribeView } from "../shared/TribeView";
import type { Unit } from "./Unit";

export type Tribe = Omit<TribeView, "units"> & {
  readonly units: ReadonlyArray<Unit>;
};
