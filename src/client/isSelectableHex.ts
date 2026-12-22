import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { myUnits } from "./myUnits";
import { mySettlements } from "./mySettlements";

export function isSelectableHex(view: PlayerView, at: HexKey): boolean {
  return (
    myUnits(view).some((unit) => unit.at === at) ||
    mySettlements(view).some((settlement) => settlement.at === at)
  );
}
