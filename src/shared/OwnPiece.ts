import type { HexKey } from "./HexKey";
import type { SettlementLevel } from "./SettlementLevel";
import type { UnitKind } from "./UnitKind";

export type OwnPiece =
  | { readonly kind: "unit"; readonly id: number; readonly unitKind: UnitKind; readonly at: HexKey }
  | {
      readonly kind: "settlement";
      readonly id: number;
      readonly level: SettlementLevel;
      readonly at: HexKey;
    };
