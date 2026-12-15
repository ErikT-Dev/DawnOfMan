import type { HexEffect } from "../shared/HexEffect";
import { gainHexEffects } from "./gainHexEffects";
import type { Tribe } from "./Tribe";

export function gainWhatFits(tribe: Tribe, gains: ReadonlyArray<HexEffect>): Tribe {
  const gained = gainHexEffects(tribe, gains, undefined);
  return gained.ok ? gained.value : tribe;
}
