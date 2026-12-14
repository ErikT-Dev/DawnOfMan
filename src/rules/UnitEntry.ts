import type { HexKey } from "../shared/HexKey";
import type { Tribe } from "./Tribe";

export type UnitEntry = {
  readonly tribe: Tribe;
  readonly from: HexKey;
  readonly to: HexKey;
};
