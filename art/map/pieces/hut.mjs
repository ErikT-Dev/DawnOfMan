import { closed, colour, SOOT } from "../paint/brush.mjs";

const WALL = [132, 94, 60];
const WALL_IN_SHADE = [88, 60, 40];
const WATTLE = [64, 42, 28];
const DOORWAY = [20, 13, 10];
const THATCH = [176, 134, 68];
const THATCH_IN_LIGHT = [204, 162, 88];
const THATCH_IN_SHADE = [128, 92, 46];

const wall = (brush, { x, y, width, height }) => {
  const lift = width * 0.08;
  const outline = [
    [x - width * 0.36, y - height * 0.4],
    [x - width * 0.34, y],
    [x - width * 0.15, y + lift],
    [x + width * 0.15, y + lift],
    [x + width * 0.34, y],
    [x + width * 0.36, y - height * 0.4],
  ];
  brush.line(closed(outline), 5, colour(SOOT));
  brush.fill(outline, colour(WALL));
  const shaded = [
    [x + width * 0.1, y - height * 0.4],
    [x + width * 0.12, y + lift],
    ...outline.slice(4),
  ];
  brush.fill(shaded, colour(WALL_IN_SHADE));
  for (let index = 0; index < 9; index++) {
    const across = (-0.31 + index * 0.077) * width;
    const wattle = [
      [x + across, y - height * 0.34],
      [x + across * 0.97, y + width * 0.04],
    ];
    brush.line(wattle, 1.5, colour(WATTLE, 1, 0.7));
  }
  const doorway = [
    [x - width * 0.13, y + width * 0.075],
    [x - width * 0.1, y - height * 0.27],
    [x + width * 0.05, y - height * 0.27],
    [x + width * 0.08, y + lift],
  ];
  brush.fill(doorway, colour(DOORWAY));
};

const thatch = (brush, random, { x, y, width, height }) => {
  for (let index = 0; index < 150; index++) {
    const down = random.between(0.02, 1);
    const aside = random.between(-1, 1);
    const at = (reach) => [
      x + aside * width * 0.52 * reach,
      y - height + height * reach * (0.84 - Math.abs(aside) * 0.1),
    ];
    const rgb = aside < 0.15 ? THATCH_IN_LIGHT : THATCH_IN_SHADE;
    brush.line(
      [at(down), at(Math.min(1.05, down + 0.16))],
      random.between(1.2, 2.8),
      colour(rgb, random.between(0.72, 1.18), 0.75),
    );
  }
};

const beltOf = ({ x, y, width, height }) =>
  [-1, -0.5, 0, 0.5, 1].map((aside) => [
    x + aside * width * 0.3,
    y - height * 0.53 + (1 - aside * aside) * height * 0.07,
  ]);

export const hut = (brush, random, { x, y, width }, { cloth }) => {
  const height = width * 0.8;
  const place = { x, y, width, height };
  brush.shadow(x + 6, y, width * 0.62, width * 0.2, 0.9);
  wall(brush, place);
  const roof = [
    [x - width * 0.53, y - height * 0.27],
    [x - width * 0.3, y - height * 0.66],
    [x - width * 0.04, y - height],
    [x + width * 0.05, y - height],
    [x + width * 0.3, y - height * 0.66],
    [x + width * 0.53, y - height * 0.27],
    [x + width * 0.28, y - height * 0.16],
    [x, y - height * 0.12],
    [x - width * 0.28, y - height * 0.16],
  ];
  brush.line(closed(roof), 5, colour(SOOT));
  brush.fill(roof, colour(THATCH));
  brush.within(roof, () => {
    thatch(brush, random, place);
    brush.line(beltOf(place), height * 0.13, colour(SOOT, 1, 0.6));
    brush.line(beltOf(place), height * 0.1, colour(cloth, 1.08));
  });
};
