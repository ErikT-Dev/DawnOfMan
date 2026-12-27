import { CREAM, fill, stroke, strokes } from "./paint.mjs";
import { limb, limbs, line, placed, within } from "./shapes.mjs";

export const pointsAlong = (points) =>
  line(points)
    .slice(1)
    .split("L")
    .map((point) => point.split(" ").map(Number));

export const rope = (points, width, colour, dark, every = 3) => {
  const spine = pointsAlong(points);
  const turns = spine.flatMap(([x, y], k) => {
    if (k % every !== 0 || k === 0 || k >= spine.length - 1) {
      return [];
    }
    const [beforeX, beforeY] = spine[k - 1];
    const [afterX, afterY] = spine[k + 1];
    const angle = Math.atan2(afterY - beforeY, afterX - beforeX) + 0.85;
    const reach = [Math.cos(angle) * width * 0.6, Math.sin(angle) * width * 0.6];
    return [[x - reach[0], y - reach[1], reach[0] * 2, reach[1] * 2]];
  });
  return {
    paint: limb(
      points.map(([x, y]) => [x, y, width]),
      colour,
    ),
    lines: strokes(turns, Math.max(2.6, width * 0.13), dark),
  };
};

export const scallop = (x, y, size, turn, colour = CREAM, dark = "#a8784a") => {
  const angles = Array.from({ length: 9 }, (unused, k) => -Math.PI * (0.1 + 0.1 * k));
  const ribs = angles.map((angle) => [Math.cos(angle) * 88, 40 + Math.sin(angle) * 104]);
  return {
    paint: placed(
      x,
      y,
      size,
      turn,
      fill("M-26 34H26L20 58H-20Z", colour) +
        limbs(
          ribs.map(([toX, toY]) => [
            [0, 44, 12],
            [toX * 0.6, 44 + (toY - 44) * 0.6, 32],
            [toX, toY, 33],
          ]),
          colour,
        ),
    ),
    lines: placed(
      x,
      y,
      size,
      turn,
      strokes(
        ribs.slice(1).map(([toX, toY], k) => {
          const [fromX, fromY] = ribs[k];
          const [midX, midY] = [(fromX + toX) / 2, (fromY + toY) / 2];
          return [midX * 0.3, 44 + (midY - 44) * 0.3, midX * 0.72, (midY - 44) * 0.72];
        }),
        4,
        dark,
      ),
    ),
  };
};

export const mesh = (area, step, width, colour, bow = 0) =>
  within(
    area,
    stroke(
      Array.from({ length: Math.ceil(1100 / step) }, (unused, k) => {
        const x = k * step - 450;
        return `M${x} -10Q${x + 210 + bow} 200 ${x + 420} 420M${x + 420} -10Q${x + 210 - bow} 200 ${x} 420`;
      }).join(""),
      width,
      colour,
    ),
  );
