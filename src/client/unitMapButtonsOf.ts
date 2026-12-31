import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { hexNeighbours } from "./hexNeighbours";
import { TILE_SIDES } from "./map/TILE_SIDES";
import { missingFoodPriceOf } from "./missingFoodPriceOf";
import { tileName } from "./tileName";
import { unitChecksAt } from "./unitChecksAt";
import type { UnitMapButton } from "./UnitMapButton";
import { unitTilesAt } from "./unitTilesAt";

function wordsOf(label: string, price: string | null): string {
  return price === null ? label : `${label}, ${price}`;
}

function scoutButtonsOf(view: PlayerView, unit: HexKey): ReadonlyArray<UnitMapButton> {
  const price = missingFoodPriceOf(view, { type: "scout" });
  const neighbours = hexNeighbours(unit);
  const toScout = unitTilesAt(view, unit)?.scout ?? [];
  return TILE_SIDES.flatMap((side, index) => {
    const at = neighbours[index];
    const name = `${wordsOf("Scout", price)}, ${side} of ${tileName(view, unit)}`;
    return at !== undefined && toScout.includes(at)
      ? [{ action: "scout", label: "Scout", name, price, unit, at }]
      : [];
  });
}

export function unitMapButtonsOf(
  view: PlayerView,
  unit: HexKey | null,
): ReadonlyArray<UnitMapButton> {
  if (unit === null) {
    return [];
  }
  const possible = (unitChecksAt(view, unit) ?? [])
    .filter(({ check }) => check.kind === "possible")
    .map(({ action }) => action);
  const place = tileName(view, unit);
  const price = missingFoodPriceOf(view, { type: "forage", at: unit });
  const forage: UnitMapButton = {
    action: "forage",
    label: "Forage",
    name: `${wordsOf("Forage", price)}: ${place}`,
    price,
    unit,
    at: unit,
  };
  const hunt: UnitMapButton = {
    action: "hunt",
    label: "Hunt",
    name: `Hunt: ${place}`,
    price: null,
    unit,
    at: unit,
  };
  return [forage, hunt, ...scoutButtonsOf(view, unit)].filter(({ action }) =>
    possible.includes(action),
  );
}
