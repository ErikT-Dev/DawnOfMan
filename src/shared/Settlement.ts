import type { HexKey } from "./HexKey";
import type { SettlementLevel } from "./SettlementLevel";

export type Settlement = {
  readonly level: SettlementLevel;
  readonly at: HexKey;
};
