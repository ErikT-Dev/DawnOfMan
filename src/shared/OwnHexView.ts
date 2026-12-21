import type { HexEffect } from "./HexEffect";
import type { HexKey } from "./HexKey";

export type OwnHexView = {
  readonly at: HexKey;
  readonly effect: HexEffect;
  readonly hasFoodTypeTech: boolean;
};
