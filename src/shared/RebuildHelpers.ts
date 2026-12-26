import type { HexKey } from "./HexKey";
import type { SettlementLevel } from "./SettlementLevel";

export type RebuildHelpers = {
  readonly level: SettlementLevel;
  readonly helpers: ReadonlyArray<HexKey>;
};
