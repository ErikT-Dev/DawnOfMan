import { closed, colour, SOOT } from "../paint/brush.mjs";

const STONE = [134, 128, 116];
const STONE_IN_SHADE = [84, 80, 74];

export const menhir = (brush, { x, y, height }, { cloth }) => {
  brush.shadow(x + 4, y, 15, 5, 0.9);
  const outline = [
    [x - 11, y + 2],
    [x - 9, y - height * 0.8],
    [x - 2, y - height],
    [x + 7, y - height * 0.88],
    [x + 11, y + 1],
  ];
  brush.line(closed(outline), 4.6, colour(SOOT));
  brush.fill(outline, colour(STONE));
  const shaded = [[x + 2, y + 2], [x + 1, y - height * 0.95], ...outline.slice(3)];
  brush.fill(shaded, colour(STONE_IN_SHADE));
  const sign = [
    [x - 6, y - height * 0.5],
    [x - 1, y - height * 0.62],
    [x + 3, y - height * 0.48],
    [x - 2, y - height * 0.4],
  ];
  brush.line(sign, 2.2, colour(cloth, 1.1));
};
