import type { HexKey } from "./HexKey";

export type FreeMove = {
  readonly from: HexKey;
  readonly to: HexKey;
};
