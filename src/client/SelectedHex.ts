import type { HexKey } from "../shared/HexKey";

export type SelectedHex = {
  readonly selected: HexKey | null;
  readonly selectedUnit: HexKey | null;
  readonly openTile: (at: HexKey | null) => void;
};
