import { COAL, fill, oval, shaded, spray, stroke } from "./paint.mjs";
import { placed, shape } from "./shapes.mjs";

const HIDE_HALF = [
  [0, -112],
  [22, -106],
  [36, -84],
  [84, -108],
  [106, -88],
  [76, -48],
  [66, 0],
  [76, 44],
  [112, 86],
  [90, 110],
  [44, 82],
  [14, 94],
];
export const hide = (x, y, size, turn, colour, more = "") =>
  placed(
    x,
    y,
    size,
    turn,
    fill(
      shape([
        ...HIDE_HALF,
        [0, 128],
        ...HIDE_HALF.slice(1)
          .reverse()
          .map(([atX, atY]) => [-atX, atY]),
      ]),
      colour,
      more,
    ),
  );

export const hut = (x, y, size, colour, light) =>
  placed(
    x,
    y,
    size,
    0,
    stroke("M-8-58 6-72M8-58-6-72", 5, colour) +
      shaded(fill("M0-64 42 20H-42Z", colour), spray(-14, -10, 26, 40, light, 0.8)) +
      fill("M0-26 13 20H-13Z", COAL),
  );

export const vat = (x, y, size, clay, light, liquid) =>
  placed(
    x,
    y,
    size,
    0,
    shaded(
      fill("M-84 0C-84 50-66 96-46 104H46C66 96 84 50 84 0Z", clay),
      spray(-40, 40, 40, 70, light, 0.8),
    ) +
      oval(0, 0, 88, 30, light) +
      oval(0, 2, 76, 23, COAL) +
      oval(0, 5, 70, 18, liquid),
  );
