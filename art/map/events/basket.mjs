import { tuft } from "../lands/plants.mjs";
import { closed, colour, SOOT } from "../paint/brush.mjs";

const WALL = [120, 82, 44];
const WEAVE = [172, 124, 70];
const BRIM = [158, 114, 64];
const INSIDE = [34, 22, 14];
const LEAF = [96, 122, 58];
const RED_BERRY = [168, 48, 40];
const BLUE_BERRY = [92, 78, 138];
const ROWS = 7;
const WEAVES_IN_A_ROW = 12;

const wallOf = ({ x, y, width }, height, depth) => [
  [x - width * 0.5, y - height],
  [x + width * 0.5, y - height],
  [x + width * 0.38, y - height * 0.1],
  [x + width * 0.2, y + depth * 0.5],
  [x - width * 0.2, y + depth * 0.5],
  [x - width * 0.38, y - height * 0.1],
];

const weave = (brush, random, { x, y, width }, height, depth) => {
  const size = { long: width * 0.062, short: height * 0.062 };
  for (let row = 0; row < ROWS; row++) {
    const isOdd = row % 2 === 1;
    for (let index = 0; index < WEAVES_IN_A_ROW; index++) {
      const across = -0.55 + index * 0.1 + (isOdd ? 0.05 : 0);
      const down = height * (0.17 * row - 0.92) + depth * (0.9 - 3.4 * across * across);
      const light = (across < 0 ? 1.08 : 0.72) * random.between(0.82, 1.18);
      const angle = isOdd ? 0.3 : -0.3;
      brush.dab(x + across * width, y + down, { ...size, angle }, colour(WEAVE, light));
    }
  }
};

const herbs = (brush, random, { x, width }, top) => {
  for (let index = 0; index < 7; index++) {
    tuft(brush, random, {
      x: x + random.between(-0.3, 0.3) * width,
      y: top + random.between(-2, 3),
      height: width * random.between(0.26, 0.4),
      blades: 5,
      rgb: LEAF,
    });
  }
};

const berries = (brush, random, { x, width }, top) => {
  for (let index = 0; index < 12; index++) {
    const berryX = x + random.between(-0.32, 0.32) * width;
    const berryY = top + random.between(-5, 4);
    const rgb = index % 3 === 0 ? BLUE_BERRY : RED_BERRY;
    brush.dab(berryX, berryY, { long: 4.3, short: 4.3 }, colour(SOOT));
    brush.dab(berryX, berryY, { long: 3.2, short: 3.2 }, colour(rgb, random.between(0.85, 1.2)));
  }
};

const fewBerries = (brush, random, { x, width }, top) => {
  for (let index = 0; index < 4; index++) {
    brush.dab(
      x + random.between(-0.2, 0.2) * width,
      top + random.between(-1, 4),
      { long: 3, short: 3 },
      colour(RED_BERRY, random.between(0.8, 1.2)),
    );
  }
};

export const FILLINGS = {
  empty: [],
  herbs: [herbs],
  berries: [berries],
  "few-berries": [fewBerries],
  both: [herbs, berries],
};

export const basket = (brush, random, place) => {
  const { x, y, width, filling } = place;
  const height = width * 0.62;
  const depth = width * 0.19;
  const top = y - height;
  const wall = wallOf(place, height, depth);
  brush.shadow(x, y, width * 0.62, width * 0.17, 0.9);
  brush.fill(wall, colour(WALL));
  brush.line(closed(wall), 3.6, colour(SOOT));
  brush.within(wall, () => weave(brush, random, place, height, depth));
  brush.dab(x, top, { long: width * 0.53, short: depth + 2 }, colour(SOOT));
  brush.dab(x, top, { long: width * 0.5, short: depth }, colour(BRIM));
  brush.dab(x, top + 1, { long: width * 0.42, short: depth * 0.72 }, colour(INSIDE));
  FILLINGS[filling].forEach((fill) => fill(brush, random, place, top));
};
