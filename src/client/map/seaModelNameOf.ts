import type { HexKey } from "../../shared/HexKey";
import { stableHashOf } from "./stableHashOf";
import { variantNameOf } from "./variantNameOf";

const SEA_VARIANTS = 2;

export function seaModelNameOf(at: HexKey): string {
  return variantNameOf("sea", SEA_VARIANTS, stableHashOf(at));
}
