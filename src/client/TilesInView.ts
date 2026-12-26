import type { HexKey } from "../shared/HexKey";

export type TilesInView = {
  readonly id: string;
  readonly tiles: ReadonlyArray<HexKey>;
  readonly coveredHeight: number;
};
