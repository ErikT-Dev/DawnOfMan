import { isInClearing, varied } from "../paint/scatter.mjs";
import { isInsideTile } from "../paint/tile_edge.mjs";
import { reeds } from "./plants.mjs";

const POOLS = [
  [-70, -58, 50, 23],
  [52, -62, 60, 25],
  [0, -106, 34, 12],
  [6, 110, 58, 15],
  [-134, 34, 17, 26],
  [135, 26, 16, 28],
];

const poolsOf = (random, { isCleared, isMirrored }) => {
  const pools = varied(random, isMirrored, POOLS);
  return isCleared ? pools.filter((pool) => !isInClearing(pool)) : pools;
};

const reedsAround = ({ x, y, width, random }) =>
  Array.from({ length: width > 40 ? 10 : 4 }, () => {
    const angle = random.between(2.6, 6.6);
    return {
      x: x + Math.cos(angle) * width * 1.08,
      y: y + Math.sin(angle) * width * 0.47,
      random: random.fork(),
    };
  }).filter((spot) => isInsideTile(spot.x, spot.y, 14));

export const wetlands = {
  ground: { dark: [56, 54, 34], light: [92, 88, 54], patches: null },
  thingsOf: (random, look) =>
    poolsOf(random, look)
      .flatMap(reedsAround)
      .map((spot) => ({
        y: spot.y,
        spot,
        leavesTheClearing: true,
        draw: (brush) => reeds(brush, spot.random, spot),
      })),
  poolsOf,
};
