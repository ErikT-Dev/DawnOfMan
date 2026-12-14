import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import type { UnitView } from "../shared/UnitView";

export function enemyUnitsOf(view: PlayerView, tribe: TribeView): ReadonlyArray<UnitView> {
  return view.tribes.filter((other) => other.seat !== tribe.seat).flatMap((other) => other.units);
}
