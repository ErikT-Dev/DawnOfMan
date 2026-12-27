import type { HexKey } from "../shared/HexKey";
import type { TileBonus } from "../shared/TileBonus";

export type TileBonusChoice = {
  readonly chosen: TileBonus | null;
  readonly foundTiles: ReadonlyArray<HexKey> | null;
  readonly toggle: (bonus: TileBonus) => void;
  readonly clear: () => void;
};
