import type { HexView } from "../../shared/HexView";
import { landSlugOf } from "../landSlugOf";
import { seaModelNameOf } from "./seaModelNameOf";
import { stableHashOf } from "./stableHashOf";
import { variantNameOf } from "./variantNameOf";

const LAND_VARIANTS = 3;
const FACE_DOWN_MODEL = "face-down";

export function tileModelNameOf(hex: HexView): string {
  if (hex.kind !== "face_up") {
    return FACE_DOWN_MODEL;
  }
  if (hex.land === "Sea") {
    return seaModelNameOf(hex.at);
  }
  return variantNameOf(landSlugOf(hex.land), LAND_VARIANTS, stableHashOf(hex.at));
}
