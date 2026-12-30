import { closed, colour, SOOT } from "../paint/brush.mjs";

const POLE = [128, 90, 54];

export const flag = (brush, random, { x, y, height }, { cloth }) => {
  brush.shadow(x, y, 9, 3, 0.7);
  const pole = [
    [x, y],
    [x + 1, y - height],
  ];
  brush.line(pole, 6.4, colour(SOOT));
  brush.line(pole, 3.4, colour(POLE));
  const top = y - height;
  const pennant = [
    [x + 2, top + 2],
    [x + 20, top + 5],
    [x + 42, top + 13],
    [x + 24, top + 19],
    [x + 2, top + 25],
  ];
  brush.line(closed(pennant), 4.4, colour(SOOT));
  brush.fill(pennant, colour(cloth, 1.12));
  for (let index = 0; index < 12; index++) {
    const startX = x + random.between(3, 30);
    const startY = top + random.between(6, 20);
    const weave = [
      [startX, startY],
      [startX + random.between(4, 9), startY + 1],
    ];
    brush.line(weave, 1.4, colour(cloth, random.between(0.75, 1.35), 0.7));
  }
};
