import type { Domestication } from "./Domestication";
import type { HexKey } from "./HexKey";

export type DomesticationTiles = {
  readonly kind: Domestication;
  readonly at: ReadonlyArray<HexKey>;
};
