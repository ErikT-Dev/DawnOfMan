import type { HexKey } from "../shared/HexKey";
import type { LandType } from "../shared/LandType";

export type MapHex = {
  readonly at: HexKey;
  readonly hex: number;
  readonly land: LandType;
  readonly isFaceUp: boolean;
};
