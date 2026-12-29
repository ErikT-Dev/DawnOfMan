import type { HexKey } from "../../../shared/HexKey";
import type { LandType } from "../../../shared/LandType";
import { landSlugOf } from "../../landSlugOf";
import { eventVersionAt } from "../events/eventVersionAt";
import { LAND_PAINTING_VERSIONS } from "./LAND_PAINTING_VERSIONS";

export function tilePaintingNameOf(at: HexKey, land: LandType): string {
  return `${landSlugOf(land)}-${String(eventVersionAt(at, LAND_PAINTING_VERSIONS))}`;
}
