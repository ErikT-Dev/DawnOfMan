import type { HexView } from "../../../shared/HexView";
import { landSlugOf } from "../../landSlugOf";
import { stableHashOf } from "../stableHashOf";
import { variantNameOf } from "../variantNameOf";
import { LAND_PAINTING_VERSIONS } from "./LAND_PAINTING_VERSIONS";
import { PAINTED_LANDS } from "./PAINTED_LANDS";

export function landPaintingNameOf(hex: HexView, isMiddleTaken: boolean): string | null {
  if (hex.kind !== "face_up" || !PAINTED_LANDS.includes(hex.land)) {
    return null;
  }
  const name = variantNameOf(landSlugOf(hex.land), LAND_PAINTING_VERSIONS, stableHashOf(hex.at));
  return isMiddleTaken || hex.eventSpot !== null ? `${name}-clear` : name;
}
