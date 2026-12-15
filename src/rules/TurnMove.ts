import type { HexKey } from "../shared/HexKey";
import type { UnitKind } from "../shared/UnitKind";

export type TurnMove = {
  readonly kind: UnitKind;
  readonly from: HexKey;
  readonly to: HexKey;
};
