import { scatter, treeStaysInside } from "../paint/scatter.mjs";
import { conifer, tuft } from "./plants.mjs";

const TALLEST_CONIFER = 80;
const GRASS = [80, 96, 82];

const conifers = (random) => {
  const isInside = treeStaysInside({
    height: TALLEST_CONIFER - 10,
    halfWidth: TALLEST_CONIFER * 0.3,
    widestAt: 0.1,
  });
  const fits = (x, y) => (y < -6 || Math.abs(x) > 104) && isInside(x, y);
  return scatter(random, { count: 27, gap: 25, margin: 20, fits }).map((spot) => ({
    y: spot.y,
    spot,
    leavesTheClearing: true,
    draw: (brush) =>
      conifer(brush, spot.random, { ...spot, height: spot.random.between(54, TALLEST_CONIFER) }),
  }));
};

const grass = (random) =>
  scatter(random, { count: 16, gap: 20, margin: 20, fits: (_, y) => y > 25 }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) => tuft(brush, spot.random, { ...spot, height: 11, blades: 5, rgb: GRASS }),
  }));

export const taiga = {
  ground: { dark: [29, 37, 36], light: [52, 63, 60], patches: null, isMottled: true },
  thingsOf: (random) => [...conifers(random), ...grass(random)],
};
