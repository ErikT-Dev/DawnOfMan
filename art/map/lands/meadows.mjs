import { scatter } from "../paint/scatter.mjs";
import { isInsideTile } from "../paint/tile_edge.mjs";
import { specks, tuft } from "./plants.mjs";

const TALL_GRASS = [162, 140, 66];
const LOW_GRASS = [156, 133, 63];
const FLOWERS = [
  [214, 196, 146],
  [178, 84, 48],
  [196, 156, 62],
];

const grass = (random, { count, gap, margin, tallest, rgb, leavesTheClearing }) =>
  scatter(random, { count, gap, margin }).map((spot) => ({
    y: spot.y,
    spot,
    leavesTheClearing,
    draw: (brush) =>
      tuft(brush, spot.random, {
        ...spot,
        height: spot.random.between(12, tallest),
        blades: 6,
        rgb,
      }),
  }));

const flowers = (random) => {
  const fits = (x, y) => isInsideTile(x, y - 18, 6);
  return scatter(random, { count: 42, gap: 19, margin: 18, fits }).map((spot) => ({
    y: spot.y,
    spot,
    leavesTheClearing: true,
    draw: (brush) =>
      specks(brush, spot.random, {
        x: spot.x,
        y: spot.y - 12,
        count: 6,
        reach: [9, 5.5],
        size: [2.9, 2.6],
        rgb: spot.random.pick(FLOWERS),
      }),
  }));
};

export const meadows = {
  ground: { dark: [91, 75, 37], light: [146, 122, 61], patches: null },
  thingsOf: (random) => [
    ...grass(random, {
      count: 110,
      gap: 12,
      margin: 14,
      tallest: 22,
      rgb: TALL_GRASS,
      leavesTheClearing: true,
    }),
    ...grass(random, {
      count: 60,
      gap: 14,
      margin: 16,
      tallest: 20,
      rgb: LOW_GRASS,
      leavesTheClearing: false,
    }),
    ...flowers(random),
  ],
};
