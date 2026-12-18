import type { SettlementLevel } from "../shared/SettlementLevel";

export const NEXT_SETTLEMENT_LEVEL: Readonly<Record<SettlementLevel, SettlementLevel | null>> = {
  settlement: "village",
  village: "city",
  city: null,
};
