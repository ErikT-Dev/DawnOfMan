import type { HexKey } from "./HexKey";
import type { UnitKind } from "./UnitKind";

export type UnitView = {
  readonly kind: UnitKind;
  readonly at: HexKey;
  readonly movesUsed: number;
  readonly isTapped: boolean;
  readonly isNew: boolean;
};
