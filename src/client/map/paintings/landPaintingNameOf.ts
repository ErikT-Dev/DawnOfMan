import type { HexView } from "../../../shared/HexView";
import { landSlugOf } from "../../landSlugOf";
import { eventVersionAt } from "../events/eventVersionAt";
import { LAND_PAINTING_VERSIONS } from "./LAND_PAINTING_VERSIONS";

export function landPaintingNameOf(hex: HexView, isMiddleTaken: boolean): string | null {
  if (hex.kind !== "face_up") {
    return null;
  }
  const version = eventVersionAt(hex.at, LAND_PAINTING_VERSIONS);
  const name = `${landSlugOf(hex.land)}-${String(version)}`;
  return isMiddleTaken || hex.eventSpot !== null ? `${name}-clear` : name;
}
