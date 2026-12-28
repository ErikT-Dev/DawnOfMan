import { scatter } from "../paint/scatter.mjs";
import { specks, tuft } from "./plants.mjs";
import { boulder } from "./rocks.mjs";

const DRY_GRASS = [142, 104, 62];
const STONE = [108, 108, 104];
const MOSS = [128, 62, 42];
const SNOW = [150, 156, 160];

const grass = (random) =>
  scatter(random, { count: 30, gap: 24, margin: 20 }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) =>
      tuft(brush, spot.random, {
        ...spot,
        height: spot.random.between(9, 15),
        blades: 6,
        rgb: DRY_GRASS,
      }),
  }));

const stones = (random) => {
  const fits = (x, y) => y < -42 || Math.abs(x) > 116 || y > 104;
  return scatter(random, { count: 11, gap: 38, margin: 28, fits }).map((spot) => ({
    y: spot.y,
    spot,
    leavesTheClearing: true,
    draw: (brush) =>
      boulder(brush, spot.random, { ...spot, width: spot.random.between(20, 42), rgb: STONE }),
  }));
};

const moss = (random) =>
  scatter(random, { count: 24, gap: 19, margin: 20 }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) =>
      specks(brush, spot.random, {
        ...spot,
        count: 6,
        reach: [9, 4],
        size: [3, 1.7],
        rgb: MOSS,
      }),
  }));

export const tundra = {
  ground: {
    dark: [74, 77, 76],
    light: [122, 124, 117],
    patches: { rgb: SNOW, strength: 1 },
  },
  thingsOf: (random) => [...stones(random), ...grass(random), ...moss(random)],
};
