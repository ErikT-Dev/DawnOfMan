import { scatter, treeStaysInside } from "../paint/scatter.mjs";
import { bush, tuft } from "./plants.mjs";
import { boulder } from "./rocks.mjs";

const DRY_GRASS = [146, 107, 68];
const STONE = [122, 104, 80];
const WIDEST_BUSH = 36;

const bushes = (random) => {
  const isInside = treeStaysInside({
    height: WIDEST_BUSH * 0.75,
    halfWidth: WIDEST_BUSH * 0.62,
    widestAt: 0.4,
  });
  const fits = (x, y) => (y < -28 || Math.abs(x) > 108 || y > 98) && isInside(x, y);
  return scatter(random, { count: 30, gap: 24, margin: 20, fits }).map((spot) => ({
    y: spot.y,
    spot,
    leavesTheClearing: true,
    draw: (brush) =>
      bush(brush, spot.random, { ...spot, width: spot.random.between(20, WIDEST_BUSH) }),
  }));
};

const grass = (random) =>
  scatter(random, { count: 34, gap: 16, margin: 16 }).map((spot) => ({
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

const stones = (random) =>
  scatter(random, { count: 6, gap: 44, margin: 26 }).map((spot) => ({
    y: spot.y,
    spot,
    leavesTheClearing: true,
    draw: (brush) =>
      boulder(brush, spot.random, { ...spot, width: spot.random.between(10, 18), rgb: STONE }),
  }));

export const shrublands = {
  ground: { dark: [84, 59, 40], light: [129, 93, 61], patches: null },
  thingsOf: (random) => [...bushes(random), ...grass(random), ...stones(random)],
};
