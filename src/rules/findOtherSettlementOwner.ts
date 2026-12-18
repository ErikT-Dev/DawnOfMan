import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

export function findOtherSettlementOwner(state: GameState, by: Seat, at: HexKey): Tribe | undefined {
  return state.tribes.find(
    (tribe) => tribe.seat !== by && tribe.settlements.some((settlement) => settlement.at === at),
  );
}
