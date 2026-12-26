import type { ClosedTileReason } from "./ClosedTileReason";
import type { HexKey } from "./HexKey";

export type ClosedTile = {
  readonly at: HexKey;
  readonly why: ClosedTileReason;
};
