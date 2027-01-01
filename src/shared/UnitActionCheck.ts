import type { ActionCheck } from "./ActionCheck";
import type { SettlementLevel } from "./SettlementLevel";
import type { UnitActionType } from "./UnitActionType";

export type UnitActionCheck =
  | { readonly action: UnitActionType; readonly check: ActionCheck }
  | {
      readonly action: "rebuild";
      readonly level: SettlementLevel | null;
      readonly check: ActionCheck;
    };
