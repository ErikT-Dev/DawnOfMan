import type { HexKey } from "../shared/HexKey";

export type TileList = {
  readonly selected: HexKey | null;
  readonly onPoint: (at: HexKey | null) => void;
  readonly onSelect: (at: HexKey) => void;
};
