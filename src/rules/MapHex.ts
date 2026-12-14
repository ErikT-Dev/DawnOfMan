import type { ExtraType } from "../shared/ExtraType";
import type { ForageType } from "../shared/ForageType";
import type { HexKey } from "../shared/HexKey";
import type { LandType } from "../shared/LandType";

export type MapHex = {
  readonly at: HexKey;
  readonly hex: number;
  readonly land: LandType;
  readonly forage: ForageType;
  readonly extra: ExtraType;
  readonly isFaceUp: boolean;
};
