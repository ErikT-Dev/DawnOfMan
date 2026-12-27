import { chance, strokes } from "./paint.mjs";

export const tufts = (seed, count, x, y, w, h, dx, dy) => {
  const next = chance(seed);
  return Array.from({ length: count }, () => [
    x + next() * w,
    y + next() * h,
    dx * (0.6 + next() * 0.8),
    dy * (0.6 + next() * 0.8),
  ]);
};
export const fur = (seed, count, x, y, w, h, dx, dy, width, colours) =>
  colours
    .map((colour, k) => strokes(tufts(seed + k * 17, count, x, y, w, h, dx, dy), width, colour))
    .join("");
