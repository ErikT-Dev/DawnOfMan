import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import type { Settlement } from "../shared/Settlement";

export function settlementOnHex(
  view: PlayerView,
  at: HexKey,
): { readonly seat: Seat; readonly settlement: Settlement } | null {
  for (const tribe of view.tribes) {
    const settlement = tribe.settlements.find((candidate) => candidate.at === at);
    if (settlement !== undefined) {
      return { seat: tribe.seat, settlement };
    }
  }
  return null;
}
