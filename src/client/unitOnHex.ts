import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import type { UnitView } from "../shared/UnitView";

export function unitOnHex(
  view: PlayerView,
  at: HexKey,
): { readonly seat: Seat; readonly unit: UnitView } | null {
  for (const tribe of view.tribes) {
    const unit = tribe.units.find((candidate) => candidate.at === at);
    if (unit !== undefined) {
      return { seat: tribe.seat, unit };
    }
  }
  return null;
}
