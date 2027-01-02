import { hexCentre } from "../hexCentre";
import { FOG_HEXES } from "./FOG_HEXES";

const MARGIN = 3.25;
const CENTRES = FOG_HEXES.map(hexCentre);

export const FOG_AREA = {
  width: 2 * (Math.max(...CENTRES.map(([x]) => x)) + MARGIN),
  height: 2 * (Math.max(...CENTRES.map(([, z]) => z)) + MARGIN),
} as const;
