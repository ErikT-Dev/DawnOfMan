import type { HexKey } from "../shared/HexKey";
import type { UnitKind } from "../shared/UnitKind";

export type Unit = {
  readonly id: number;
  readonly kind: UnitKind;
  readonly at: HexKey;
  readonly movesUsed: number;
  readonly isTapped: boolean;
  readonly isNew: boolean;
};
