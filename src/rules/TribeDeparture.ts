import type { TribeView } from "../shared/TribeView";
import type { TribeSettlement } from "./TribeSettlement";
import type { Unit } from "./Unit";

export type TribeDeparture = Pick<TribeView, "influenceCount" | "strength" | "age"> & {
  readonly round: number;
  readonly leftAt: number;
  readonly units: ReadonlyArray<Unit>;
  readonly settlements: ReadonlyArray<TribeSettlement>;
  readonly completeCards: number;
};
