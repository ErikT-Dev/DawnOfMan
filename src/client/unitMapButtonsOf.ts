import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { missingFoodPriceOf } from "./missingFoodPriceOf";
import { unitChecksAt } from "./unitChecksAt";
import type { UnitMapButton } from "./UnitMapButton";

export function unitMapButtonsOf(
  view: PlayerView,
  at: HexKey | null,
): ReadonlyArray<UnitMapButton> {
  if (at === null) {
    return [];
  }
  const possible = (unitChecksAt(view, at) ?? [])
    .filter(({ check }) => check.kind === "possible")
    .map(({ action }) => action);
  const forage: UnitMapButton = {
    action: "forage",
    name: "Forage",
    price: missingFoodPriceOf(view, { type: "forage", at }),
    at,
  };
  const hunt: UnitMapButton = { action: "hunt", name: "Hunt", price: null, at };
  return [forage, hunt].filter(({ action }) => possible.includes(action));
}
