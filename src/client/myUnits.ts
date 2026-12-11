import type { PlayerView } from "../shared/PlayerView";
import type { UnitView } from "../shared/UnitView";

export function myUnits(view: PlayerView): ReadonlyArray<UnitView> {
  return view.tribes.find((tribe) => tribe.seat === view.seat)?.units ?? [];
}
