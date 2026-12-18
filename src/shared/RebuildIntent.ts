import type { HexKey } from "./HexKey";
import type { SettlementLevel } from "./SettlementLevel";

export type RebuildIntent = {
  readonly type: "rebuild";
  readonly at: HexKey;
  readonly helper: HexKey;
  readonly level: SettlementLevel;
};
