import type { PlayerView } from "../shared/PlayerView";
import type { Settlement } from "../shared/Settlement";

export function mySettlements(view: PlayerView): ReadonlyArray<Settlement> {
  return view.tribes.find((tribe) => tribe.seat === view.seat)?.settlements ?? [];
}
