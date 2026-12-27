import type { HexKey } from "../shared/HexKey";
import type { TileSearchName } from "./TileSearchName";

export type TileSearch = {
  readonly wanted: ReadonlyArray<TileSearchName>;
  readonly tiles: ReadonlyArray<HexKey>;
  readonly toggle: (name: TileSearchName) => void;
  readonly clear: () => void;
};
