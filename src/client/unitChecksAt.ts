import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { UnitActionCheck } from "../shared/UnitActionCheck";

export function unitChecksAt(
  view: PlayerView,
  at: HexKey | null,
): ReadonlyArray<UnitActionCheck> | null {
  return view.own.actionChecks.units.find(({ unit }) => unit === at)?.actions ?? null;
}
