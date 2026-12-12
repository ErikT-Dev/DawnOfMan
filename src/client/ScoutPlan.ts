import type { HexKey } from "../shared/HexKey";

export type ScoutPlan = {
  readonly unit: HexKey;
  readonly reveal: ReadonlyArray<HexKey>;
};
