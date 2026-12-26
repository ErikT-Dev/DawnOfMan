import type { HexEffect } from "./HexEffect";
import type { HexKey } from "./HexKey";

export type TileBonus = {
  readonly hexes: string;
  readonly connectedTo: string | null;
  readonly gain: HexEffect;
  readonly at: ReadonlyArray<HexKey>;
  readonly from: ReadonlyArray<string>;
};
