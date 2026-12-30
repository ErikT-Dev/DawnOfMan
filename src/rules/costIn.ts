import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";

export function costIn(effect: HexEffect, name: HexEffectName): number {
  return Math.max(0, -(effect[name] ?? 0));
}
