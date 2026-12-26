import type { ClosedTile } from "./ClosedTile";
import type { HexKey } from "./HexKey";

export type ScoutingView = {
  readonly unit: HexKey;
  readonly opened: ReadonlyArray<HexKey>;
  readonly canUncover: ReadonlyArray<HexKey>;
  readonly canEnter: ReadonlyArray<HexKey>;
  readonly cannotEnter: ReadonlyArray<ClosedTile>;
};
