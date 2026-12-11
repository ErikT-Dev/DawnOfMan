import type { HexKey } from "./HexKey";
import type { LandType } from "./LandType";

export type HexView = {
  readonly at: HexKey;
  readonly hex: number;
  readonly land: LandType;
};
