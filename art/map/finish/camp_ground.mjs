import { mix, scaled, smoothStep } from "../paint/noise.mjs";
import { distanceOutsideTile } from "../paint/tile_edge.mjs";
import { over } from "./surface.mjs";

const EARTH = [98, 72, 46];

export const campGround =
  (edgeColour) =>
  ({ x, y, grain, middle, light }) => {
    const inside = -distanceOutsideTile(x, y);
    const reach = Math.hypot(x - 8, (y + 4) * 1.5) + 60 * (middle - 0.47);
    const earth = {
      rgb: scaled(mix(EARTH, scaled(EARTH, 1.25), middle), light * (0.8 + 0.4 * grain)),
      alpha: smoothStep(128, 84, reach) * 0.94 * smoothStep(4, 8, inside),
    };
    const band = smoothStep(5, 8, inside) * smoothStep(17, 13, inside);
    const edge = {
      rgb: scaled(edgeColour, 0.75 + 0.5 * grain),
      alpha: band * smoothStep(0.2, 0.42, grain) * 0.95,
    };
    return over(edge, earth);
  };
