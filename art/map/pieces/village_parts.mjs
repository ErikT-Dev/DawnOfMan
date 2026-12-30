import { closed, colour, SOOT } from "../paint/brush.mjs";
import { BONE } from "./BONE.mjs";

const STAKE = [104, 72, 46];
const STAKE_IN_SHADE = [62, 42, 28];
const CARVED_WOOD = [112, 74, 46];
const CARVED_WOOD_IN_SHADE = [72, 46, 30];
const EYE = [236, 222, 190];

const outlined = (brush, outline, width, rgb) => {
  brush.line(closed(outline), width, colour(SOOT));
  brush.fill(outline, colour(rgb));
};

export const stake = (brush, random, { x, y, height }) => {
  brush.shadow(x, y, 8, 3, 0.6);
  const outline = [
    [x - 5, y + 2],
    [x - 5, y - height + 9],
    [x + random.between(-1, 1), y - height],
    [x + 5, y - height + 9],
    [x + 5, y + 2],
  ];
  const lightness = random.between(0.8, 1.1);
  outlined(
    brush,
    outline,
    4,
    STAKE.map((value) => value * lightness),
  );
  brush.line(
    [
      [x + 2.4, y],
      [x + 2.4, y - height + 10],
    ],
    3,
    colour(STAKE_IN_SHADE),
  );
};

const ring = (brush, { x, y }, width, style) =>
  brush.line(
    [
      [x - 9, y],
      [x + 9, y],
    ],
    width,
    style,
  );

export const totem = (brush, { x, y }, { cloth }) => {
  brush.shadow(x, y, 16, 5, 0.9);
  const horns = [
    [x - 30, y - 72],
    [x - 9, y - 62],
    [x + 9, y - 62],
    [x + 30, y - 72],
  ];
  brush.line(horns, 10, colour(SOOT));
  brush.line(horns, 6, colour(BONE));
  const outline = [
    [x - 9, y + 2],
    [x - 10, y - 74],
    [x, y - 80],
    [x + 10, y - 74],
    [x + 9, y + 2],
  ];
  outlined(brush, outline, 5, CARVED_WOOD);
  const shaded = [[x + 3, y + 2], [x + 3, y - 78], ...outline.slice(3)];
  brush.fill(shaded, colour(CARVED_WOOD_IN_SHADE));
  ring(brush, { x, y: y - 44 }, 9, colour(cloth, 1.15));
  ring(brush, { x, y: y - 32 }, 4, colour(BONE));
  ring(brush, { x, y: y - 18 }, 8, colour(cloth));
  for (const aside of [-4, 4]) {
    brush.dab(x + aside, y - 62, { long: 2.4, short: 2.6 }, colour(EYE));
  }
  brush.line(
    [
      [x - 4, y - 53],
      [x + 4, y - 53],
    ],
    2.4,
    colour(SOOT),
  );
};
