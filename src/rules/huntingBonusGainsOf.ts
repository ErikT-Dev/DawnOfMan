import type { HexEffect } from "../shared/HexEffect";
import { hexDistance } from "./hexDistance";
import { isHexConnectedTo } from "./isHexConnectedTo";
import type { MapHex } from "./MapHex";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

function hasUnitNextTo(tribe: Tribe, hex: MapHex): boolean {
  return tribe.units.some((unit) => unit.at !== hex.at && hexDistance(unit.at, hex.at) <= 1);
}

export function huntingBonusGainsOf(
  tribe: Tribe,
  hex: MapHex,
  hexes: ReadonlyArray<MapHex>,
): ReadonlyArray<HexEffect> {
  return techEffectsOf(tribe).flatMap((effect) => {
    if (effect.kind === "action_bonus" && effect.action === "Hunting") {
      return isHexConnectedTo(tribe, hex, hexes, effect.connectedTo) ? [effect.gain] : [];
    }
    if (effect.kind === "hunting_next_to_unit" && hasUnitNextTo(tribe, hex)) {
      return [effect.gain];
    }
    return [];
  });
}
