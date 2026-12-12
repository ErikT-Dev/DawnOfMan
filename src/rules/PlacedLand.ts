import type { HexKey } from "../shared/HexKey";
import type { LandType } from "../shared/LandType";

export type PlacedLand = {
  readonly at: HexKey;
  readonly land: LandType;
};
