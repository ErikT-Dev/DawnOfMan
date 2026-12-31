import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";

export function canUnitActOn(view: PlayerView, at: HexKey): boolean {
  return view.own.actionChecks.units.some(({ unit, canAct }) => unit === at && canAct);
}
