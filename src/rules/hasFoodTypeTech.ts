import { FOOD_TYPES } from "./FOOD_TYPES";
import type { MapHex } from "./MapHex";
import type { TechEffect } from "./TechEffect";

export function hasFoodTypeTech(effects: ReadonlyArray<TechEffect>, hex: MapHex): boolean {
  return (
    FOOD_TYPES.includes(hex.extra) &&
    effects.some(
      (effect) =>
        effect.kind === "forage_bonus" &&
        effect.hexes.kind === "type" &&
        effect.hexes.type === hex.extra,
    )
  );
}
