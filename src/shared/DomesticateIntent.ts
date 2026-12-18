import type { Domestication } from "./Domestication";
import type { HexKey } from "./HexKey";

export type DomesticateIntent = {
  readonly type: "domesticate";
  readonly kind: Domestication;
  readonly unit: HexKey;
  readonly at: HexKey;
};
