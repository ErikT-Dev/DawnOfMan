import type { HexKey } from "../shared/HexKey";

export type SelectedHex = {
  readonly selected: HexKey | null;
  readonly selectedUnit: HexKey | null;
  readonly setSelected: (at: HexKey | null) => void;
  readonly openTile: (at: HexKey | null) => void;
};
