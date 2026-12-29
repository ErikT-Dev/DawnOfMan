import type { HexView } from "../../../shared/HexView";
import { tilePaintingNameOf } from "./tilePaintingNameOf";

export function landPaintingNameOf(hex: HexView, isMiddleTaken: boolean): string | null {
  if (hex.kind !== "face_up") {
    return null;
  }
  const name = tilePaintingNameOf(hex.at, hex.land);
  return isMiddleTaken || hex.eventSpot !== null ? `${name}-clear` : name;
}
