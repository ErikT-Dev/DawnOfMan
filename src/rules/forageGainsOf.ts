import type { HexEffect } from "../shared/HexEffect";
import { forageEffectOf } from "./forageEffectOf";
import type { MapHex } from "./MapHex";
import { techForageGainsOf } from "./techForageGainsOf";
import type { Tribe } from "./Tribe";

export function forageGainsOf(
  tribe: Tribe,
  hex: MapHex,
  hexes: ReadonlyArray<MapHex>,
  plentyGain: HexEffect,
): ReadonlyArray<HexEffect> {
  return [forageEffectOf(tribe, hex), ...techForageGainsOf(tribe, hex, hexes), plentyGain];
}
