import type { HexKey } from "../shared/HexKey";
import type { UnitKind } from "../shared/UnitKind";

export type GivenUnit = {
  readonly kind?: UnitKind;
  readonly at: HexKey;
  readonly movesUsed?: number;
  readonly isTapped?: boolean;
};
