import type { Domestication } from "./Domestication";
import type { HexKey } from "./HexKey";

export type DomesticatedHex = {
  readonly kind: Domestication;
  readonly at: HexKey;
};
