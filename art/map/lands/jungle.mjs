import { scatter, treeStaysInside } from "../paint/scatter.mjs";
import { jungleTree, palm, tuft } from "./plants.mjs";

const TALLEST_TREE = 94;
const TALLEST_PALM = 70;
const GRASS = [60, 90, 42];

const trees = (random) => {
  const isInside = treeStaysInside({
    height: TALLEST_TREE - 4,
    halfWidth: TALLEST_TREE * 0.38,
    widestAt: 0.65,
  });
  const fits = (x, y) => y < 4 && isInside(x, y);
  return scatter(random, { count: 9, gap: 46, margin: 26, fits }).map((spot) => ({
    y: spot.y,
    spot,
    leavesTheClearing: true,
    draw: (brush) =>
      jungleTree(brush, spot.random, { ...spot, height: spot.random.between(74, TALLEST_TREE) }),
  }));
};

const palms = (random) => {
  const isInside = treeStaysInside({ height: 62, halfWidth: 22, widestAt: 0.8 });
  const fits = (x, y) => Math.abs(x) > 98 && isInside(x, y);
  return scatter(random, { count: 4, gap: 64, margin: 26, fits }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) =>
      palm(brush, spot.random, {
        ...spot,
        height: spot.random.between(56, TALLEST_PALM),
        lean: -Math.sign(spot.x),
      }),
  }));
};

const grass = (random) =>
  scatter(random, { count: 34, gap: 17, margin: 18, fits: (_, y) => y > -10 }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) =>
      tuft(brush, spot.random, {
        ...spot,
        height: spot.random.between(14, 23),
        blades: 8,
        rgb: GRASS,
      }),
  }));

export const jungle = {
  ground: { dark: [27, 42, 24], light: [50, 75, 38], patches: null, isMottled: true },
  thingsOf: (random) => {
    const [forTrees, forPalms, forGrass] = [random.fork(), random.fork(), random.fork()];
    return [...trees(forTrees), ...palms(forPalms), ...grass(forGrass)];
  },
};
