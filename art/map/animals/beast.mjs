import { closed, colour, SOOT } from "../paint/brush.mjs";
import { BEASTS } from "./BEASTS.mjs";

const STEPS_ON_A_LIMB = 14;
const STEPS_ON_A_CURVE = 10;
const HAIRS = 90;
const PALE = [226, 216, 192];

const curveBetween = (points, at) =>
  points.flatMap((_, index) =>
    Array.from({ length: STEPS_ON_A_CURVE }, (__, step) => {
      const t = step / STEPS_ON_A_CURVE;
      return [0, 1].map((axis) => {
        const [before, from, to, after] = [-1, 0, 1, 2].map((offset) => at(index + offset)[axis]);
        return (
          0.5 *
          (2 * from +
            (to - before) * t +
            (2 * before - 5 * from + 4 * to - after) * t * t +
            (3 * from - before - 3 * to + after) * t ** 3)
        );
      });
    }),
  );

const closedCurve = (points) =>
  curveBetween(points, (index) => points[(index + points.length) % points.length]);

const openCurve = (points) => {
  const last = points.length - 1;
  const at = (index) => points[Math.max(0, Math.min(last, index))];
  return [...curveBetween(points.slice(0, last), at), points[last]];
};

export const beast = (brush, random, { kind, x, y, size, isMirrored, rgb }) => {
  const { body, limbs, patches, creases = [], stripes = [], eye, feet } = BEASTS[kind];
  const side = isMirrored ? -1 : 1;
  const placed = ([across, down]) => [x + side * (across - 50) * size, y + (down - 30) * size];
  const limb = (path, extra, style) => {
    for (let joint = 0; joint < path.length - 1; joint++) {
      for (let step = 0; step <= STEPS_ON_A_LIMB; step++) {
        const [across, down, thickness] = path[joint].map(
          (value, axis) => value + ((path[joint + 1][axis] - value) * step) / STEPS_ON_A_LIMB,
        );
        const radius = Math.max(0.9, (thickness * size) / 2) + extra;
        brush.dab(...placed([across, down]), { long: radius, short: radius }, style);
      }
    }
  };
  brush.shadow(x, y + feet * size, 40 * size, 9 * size, 0.85);
  const outline = closedCurve(body.map(placed));
  brush.line(closed(outline), 4.6, colour(SOOT));
  limbs.forEach((path) => limb(path, 2, colour(SOOT)));
  limbs.forEach((path) => limb(path, 0, colour(rgb, 0.86)));
  brush.fill(outline, colour(rgb));
  brush.within(outline, () => {
    for (let index = 0; index < HAIRS; index++) {
      const [startX, startY] = placed([random.between(0, 100), random.between(-10, 56)]);
      const lightness = random.between(0.72, 1.25) * (1.08 - (0.2 * (startY - y)) / (30 * size));
      const hair = [
        [startX, startY],
        [startX + random.between(-3, 3), startY + random.between(2, 5)],
      ];
      brush.line(hair, random.between(1, 2.4), colour(rgb, lightness, 0.7));
    }
    for (const [across, down, reach] of patches) {
      const spot = { long: reach * size * 0.7, short: reach * size * 0.5 };
      brush.dab(...placed([across, down]), spot, colour(SOOT, 1, 0.4));
    }
  });
  const creaseWidth = Math.max(1, 1.6 * size);
  creases.forEach((path) =>
    brush.line(openCurve(path.map(placed)), creaseWidth, colour(SOOT, 1, 0.7)),
  );
  stripes.forEach((path) => brush.line(openCurve(path.map(placed)), 7 * size, colour(PALE)));
  const pupil = Math.max(1.3, 2 * size);
  brush.dab(...placed(eye), { long: pupil, short: pupil }, colour(SOOT));
};
