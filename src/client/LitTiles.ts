import type { HexKey } from "../shared/HexKey";
import type { TileBonusChoice } from "./TileBonusChoice";
import type { TileSearch } from "./TileSearch";

export type LitTiles = {
  readonly foundTiles: ReadonlyArray<HexKey> | null;
  readonly tileSearch: TileSearch;
  readonly tileBonusChoice: TileBonusChoice;
};
