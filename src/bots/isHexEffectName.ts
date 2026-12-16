import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffectName } from "../shared/HexEffectName";

export function isHexEffectName(name: string): name is HexEffectName {
  return HEX_EFFECT_NAMES.some((candidate) => candidate === name);
}
