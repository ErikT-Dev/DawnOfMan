import { scaled, smoothStep } from "../paint/noise.mjs";
import { distanceOutsideTile } from "../paint/tile_edge.mjs";

export const EVENT_EDGES = {
  "easy-going": [200, 219, 232],
  plenty: [122, 160, 62],
};

export const eventEdge =
  (edgeColour) =>
  ({ x, y, grain }) => {
    const inside = -distanceOutsideTile(x, y);
    const line = smoothStep(3, 6, inside) * smoothStep(15, 11, inside);
    const worn = 0.72 + 0.28 * smoothStep(0.2, 0.4, grain);
    const haze = smoothStep(2, 5, inside) * smoothStep(46, 8, inside) * 0.42;
    return {
      rgb: scaled(edgeColour, 0.74 + 0.5 * grain),
      alpha: Math.max(line * worn, haze) * 0.96,
    };
  };
