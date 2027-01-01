import type { HexKey } from "../shared/HexKey";
import type { Settlement } from "../shared/Settlement";
import type { SettlementLevel } from "../shared/SettlementLevel";
import { NEXT_SETTLEMENT_LEVEL } from "./NEXT_SETTLEMENT_LEVEL";
import type { SettlementAction } from "./SettlementAction";
import type { Tribe } from "./Tribe";

function upgradedSettlementOf(tribe: Tribe, at: HexKey): Settlement | undefined {
  return tribe.settlements.find(
    (settlement) => settlement.at === at && NEXT_SETTLEMENT_LEVEL[settlement.level] !== null,
  );
}

export function levelBuiltBy(tribe: Tribe, action: SettlementAction): SettlementLevel | null {
  switch (action.type) {
    case "build":
      return "settlement";
    case "upgrade": {
      const upgraded = upgradedSettlementOf(tribe, action.at);
      return upgraded === undefined ? null : NEXT_SETTLEMENT_LEVEL[upgraded.level];
    }
    case "rebuild":
      return action.level;
  }
}
