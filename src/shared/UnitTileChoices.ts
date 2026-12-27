import type { CreateTiles } from "./CreateTiles";
import type { DomesticationTiles } from "./DomesticationTiles";
import type { HexKey } from "./HexKey";
import type { RebuildHelpers } from "./RebuildHelpers";

export type UnitTileChoices = {
  readonly unit: HexKey;
  readonly move: ReadonlyArray<HexKey>;
  readonly scout: ReadonlyArray<HexKey>;
  readonly attack: ReadonlyArray<HexKey>;
  readonly create: ReadonlyArray<CreateTiles>;
  readonly buildHelpers: ReadonlyArray<HexKey>;
  readonly upgradeHelpers: ReadonlyArray<HexKey>;
  readonly rebuild: ReadonlyArray<RebuildHelpers>;
  readonly domesticate: ReadonlyArray<DomesticationTiles>;
};
