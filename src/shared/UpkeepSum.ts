import type { UpkeepCost } from "./UpkeepCost";
import type { UpkeepPart } from "./UpkeepPart";

export type UpkeepSum = {
  readonly parts: ReadonlyArray<UpkeepPart>;
  readonly partsAddUpTo: number;
  readonly foodForUnits: number;
  readonly total: UpkeepCost;
};
