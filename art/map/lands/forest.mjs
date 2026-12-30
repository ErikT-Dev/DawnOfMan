import { scatter, treeStaysInside } from "../paint/scatter.mjs";
import { oak, specks, tuft } from "./plants.mjs";

const TALLEST_OAK = 72;
const GRASS = [102, 98, 48];
const FALLEN_LEAVES = [134, 78, 36];

const oaks = (random) => {
  const fitsBelowTheEdge = treeStaysInside({
    height: TALLEST_OAK - 5,
    halfWidth: TALLEST_OAK * 0.42,
    widestAt: 0.7,
  });
  const fits = (x, y) => (y < -4 || Math.abs(x) > 104) && fitsBelowTheEdge(x, y);
  return scatter(random, { count: 17, gap: 33, margin: 24, fits }).map((spot) => ({
    y: spot.y,
    spot,
    leavesTheClearing: true,
    draw: (brush) =>
      oak(brush, spot.random, { ...spot, height: spot.random.between(52, TALLEST_OAK) }),
  }));
};

const grass = (random) =>
  scatter(random, { count: 26, gap: 17, margin: 18, fits: (_, y) => y > -10 }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) =>
      tuft(brush, spot.random, {
        ...spot,
        height: spot.random.between(10, 16),
        blades: 6,
        rgb: GRASS,
      }),
  }));

const leaves = (random) =>
  scatter(random, { count: 20, gap: 18, margin: 18 }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) =>
      specks(brush, spot.random, {
        ...spot,
        count: 4,
        reach: [7, 3],
        size: [3, 1.5],
        rgb: FALLEN_LEAVES,
      }),
  }));

export const forest = {
  ground: { dark: [44, 42, 25], light: [80, 70, 38], patches: null },
  thingsOf: (random) => [...oaks(random), ...grass(random), ...leaves(random)],
};
