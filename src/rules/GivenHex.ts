import type { HexKey } from "../shared/HexKey";

export type GivenHex = {
  readonly at: HexKey;
  readonly hex: number;
  readonly faceDown?: boolean;
};
