import { distanceOutsideTile } from "../paint/tile_edge.mjs";
import { coverOf } from "./land_ground.mjs";

const SOOT = [20, 17, 15];

export const tileShade = ({ x, y, middle }) => ({
  rgb: SOOT,
  alpha: coverOf(distanceOutsideTile(x, y)) * (0.5 + 0.24 * middle),
});
