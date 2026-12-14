import type { HexEffect } from "../shared/HexEffect";
import { HEX_EFFECTS } from "./HEX_EFFECTS";

export function hexEffectOf(hex: number): HexEffect {
  const effect = HEX_EFFECTS[hex - 1];
  if (effect === undefined) {
    throw new Error(`hex ${String(hex)} is not in data/hexes.yaml`);
  }
  return effect;
}
