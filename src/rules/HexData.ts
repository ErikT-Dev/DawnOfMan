import type { ForageType } from "../shared/ForageType";
import type { LandType } from "../shared/LandType";

export type HexData = {
  readonly hex: number;
  readonly land: LandType;
  readonly forage: ForageType;
};
