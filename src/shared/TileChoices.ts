import type { EscapeTile } from "./EscapeTile";
import type { HexKey } from "./HexKey";
import type { UnitTileChoices } from "./UnitTileChoices";

export type TileChoices = {
  readonly units: ReadonlyArray<UnitTileChoices>;
  readonly exhaust: ReadonlyArray<HexKey>;
  readonly recover: ReadonlyArray<HexKey>;
  readonly homeTerrain: ReadonlyArray<HexKey>;
  readonly escape: ReadonlyArray<EscapeTile>;
};
