import type { HexEffect } from "../shared/HexEffect";
import { readGains } from "./readGains";
import type { TechEffect } from "./TechEffect";

export function gainEffect(
  text: string,
  build: (gain: HexEffect) => TechEffect,
): ReadonlyArray<TechEffect> | undefined {
  const gain = readGains(text);
  return gain === undefined ? undefined : [build(gain)];
}
