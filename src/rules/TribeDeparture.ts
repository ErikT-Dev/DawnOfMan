import type { TribeView } from "../shared/TribeView";
import type { Unit } from "./Unit";

export type TribeDeparture = Pick<
  TribeView,
  "settlements" | "influenceCount" | "strength" | "age"
> & {
  readonly round: number;
  readonly leftAt: number;
  readonly units: ReadonlyArray<Unit>;
  readonly completeCards: number;
};
