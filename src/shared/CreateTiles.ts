import type { HexKey } from "./HexKey";

export type CreateTiles = {
  readonly partner: HexKey;
  readonly at: ReadonlyArray<HexKey>;
};
