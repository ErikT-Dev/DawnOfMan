import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { hexNeighbours } from "./hexNeighbours";
import { TILE_SIDES } from "./map/TILE_SIDES";
import { missingFoodPriceOf } from "./missingFoodPriceOf";
import { plentyHintOf } from "./plentyHintOf";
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
      ? [{ action: "scout", label: "Scout", name, price, hint: null, unit, at }]
      : [];
  });
}

function tileWorkButton(
  view: PlayerView,
  unit: HexKey,
  action: "forage" | "hunt",
  price: string | null,
): UnitMapButton {
  const hint = plentyHintOf(view, unit, action);
  const word = action === "forage" ? "Forage" : "Hunt";
  const label = hint === null ? word : `${word} +${String(hint.extra)}`;
  const name = `${wordsOf(label, price)}: ${tileName(view, unit)}`;
  return { action, label, name, price, hint, unit, at: unit };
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
  const foragePrice = missingFoodPriceOf(view, { type: "forage", at: unit });
  const forage = tileWorkButton(view, unit, "forage", foragePrice);
  const hunt = tileWorkButton(view, unit, "hunt", null);
  return [forage, hunt, ...scoutButtonsOf(view, unit)].filter(({ action }) =>
    possible.includes(action),
  );
}
