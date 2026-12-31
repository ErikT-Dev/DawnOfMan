import { hexCentre } from "../../hexCentre";
import { FOG_HEXES } from "../FOG_HEXES";
import { CORNER_TILES } from "./CORNER_TILES";

const RADIUS_WITH_THE_AREA_OF_ALL_TILES = Math.sqrt(FOG_HEXES.length);

export const MAP_OUTLINE: ReadonlyArray<readonly [number, number]> = CORNER_TILES.map((at) => {
  const [x, z] = hexCentre(at);
  const stretch = RADIUS_WITH_THE_AREA_OF_ALL_TILES / Math.hypot(x, z);
  return [x * stretch, z * stretch] as const;
});
