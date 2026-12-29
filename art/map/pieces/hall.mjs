import { closed, colour, SOOT } from "../paint/brush.mjs";

const WALL = [150, 108, 68];
const WALL_IN_LIGHT = [172, 128, 82];
const WALL_IN_SHADE = [108, 76, 48];
const RED_HANDS = [176, 74, 46];
const DOORWAY = [20, 13, 10];
const THATCH = [178, 136, 70];
const STRAW = [198, 156, 84];

const wall = (brush, random, { x, y, width, height }) => {
  const outline = [
    [x - width * 0.46, y - height * 0.62],
    [x - width * 0.45, y],
    [x + width * 0.45, y],
    [x + width * 0.46, y - height * 0.62],
  ];
  brush.line(closed(outline), 5.4, colour(SOOT));
  brush.fill(outline, colour(WALL));
  for (let index = 0; index < 60; index++) {
    const aside = random.between(-0.44, 0.42);
    const startX = x + aside * width;
    const startY = y - random.between(0.04, 0.45) * height;
    const stroke = [
      [startX, startY],
      [startX + random.between(4, 10), startY],
    ];
    const rgb = aside < 0.15 ? WALL_IN_LIGHT : WALL_IN_SHADE;
    brush.line(stroke, 1.6, colour(rgb, random.between(0.8, 1.2), 0.6));
  }
  for (const side of [-0.32, 0.32]) {
    for (const step of [-9, 0, 9]) {
      const mark = { long: 3, short: 5 };
      brush.dab(x + side * width + step, y - height * 0.22, mark, colour(RED_HANDS));
    }
  }
  const doorway = [
    [x - 12, y + 1],
    [x - 10, y - height * 0.44],
    [x + 10, y - height * 0.44],
    [x + 12, y + 1],
  ];
  brush.fill(doorway, colour(DOORWAY));
};

const roof = (brush, random, { x, y, width, height }) => {
  const outline = [
    [x - width * 0.54, y - height * 0.5],
    [x - width * 0.42, y - height * 1.24],
    [x + width * 0.42, y - height * 1.24],
    [x + width * 0.54, y - height * 0.5],
  ];
  brush.line(closed(outline), 5.4, colour(SOOT));
  brush.fill(outline, colour(THATCH));
  for (let index = 0; index < 230; index++) {
    const aside = random.between(-1, 1);
    const down = random.between(0, 0.8);
    const at = (reach) => [
      x + aside * width * (0.42 + 0.12 * reach),
      y - height * (1.24 - reach * 0.74),
    ];
    const lightness = (aside < 0.3 ? 1 : 0.7) * random.between(0.65, 1.2);
    brush.line(
      [at(down), at(Math.min(1, down + 0.2))],
      random.between(1.2, 2.8),
      colour(STRAW, lightness, 0.75),
    );
  }
};

export const hall = (brush, random, place, { cloth }) => {
  const { x, y, width, height } = place;
  const across = (half, up) => [
    [x - width * half, y - height * up],
    [x + width * half, y - height * up],
  ];
  brush.shadow(x + 6, y, width * 0.56, 16, 0.95);
  wall(brush, random, place);
  roof(brush, random, place);
  brush.line(across(0.43, 1.24), 11, colour(SOOT));
  brush.line(across(0.42, 1.24), 7.4, colour(cloth, 1.15));
  brush.line(across(0.515, 0.56), 5, colour(cloth, 0.95));
};
