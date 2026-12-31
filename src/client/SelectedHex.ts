import type { HexKey } from "../shared/HexKey";
import type { GamePick } from "./GamePick";

export type SelectedHex = {
  readonly selected: HexKey | null;
  readonly selectedUnit: HexKey | null;
  readonly gamePick: GamePick | null;
  readonly openTile: (at: HexKey | null) => void;
};
