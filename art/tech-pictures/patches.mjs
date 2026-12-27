import { bison, stagAt } from "./background.mjs";
import { turned } from "./figures.mjs";
import { fur, tufts } from "./fur.mjs";
import { fill, fineLines, shaded, spray, stroke, strokes } from "./paint.mjs";
import { COAL, CREAM, HIDE, SOOT } from "./palette.mjs";
import { limbs, within } from "./shapes.mjs";

const spanOf = (list) => {
  const points = list.flat();
  const left = Math.min(...points.map(([x, , width]) => x - width / 2));
  const right = Math.max(...points.map(([x, , width]) => x + width / 2));
  const top = Math.min(...points.map(([, y, width]) => y - width / 2));
  const bottom = Math.max(...points.map(([, y, width]) => y + width / 2));
  return { x: (left + right) / 2, wide: right - left, top, tall: bottom - top, bottom };
};

export const patch = (outline, colour, light = "") => shaded(fill(outline, colour), light);

export const bulk = (list, colour, { light, shade = SOOT, more = "" }) => {
  const { x, wide, top, tall, bottom } = spanOf(list);
  return shaded(
    limbs(list, colour),
    spray(x, top, wide * 0.6, tall * 0.45, light, 0.85) +
      spray(x, bottom, wide * 0.6, tall * 0.4, shade, 0.75) +
      more,
  );
};

export const softly = (list, colour, extra = 16) =>
  `<g filter="url(#melt)" opacity=".75">${limbs(
    list.map((points) => points.map(([x, y, width]) => [x, y, width + extra])),
    colour,
  )}</g>`;

export const hairs = (list, seed, count, [dx, dy], colours = [SOOT, COAL]) => {
  const { x, wide, top, tall } = spanOf(list);
  return within(
    limbs(list, COAL),
    fur(seed, count, x - wide / 2, top, wide, tall, dx, dy, 2.2, colours),
  );
};

export const ripples = (rows, width, colour) =>
  stroke(
    rows
      .map(
        ([x, y, count, swing = 7]) =>
          `M${x} ${y}q14 ${-swing} 28 0${Array.from({ length: count - 1 }, (unused, k) => `t28 ${(k % 3) - 1}`).join("")}`,
      )
      .join(""),
    width,
    colour,
  );

export const planted = (area, seed, count, colours, [dx, dy] = [2, -13]) =>
  within(area, fur(seed, count, 0, 0, 600, 420, dx, dy, 3.4, colours));

export const grass = (seed, y, colour) =>
  strokes(tufts(seed, 38, 14, y, 570, 8, 2, -14), 2.6, colour);

export const farHerd = (places, colour = HIDE, opacity = 0.6) =>
  `<g opacity="${opacity}">${fineLines(
    places
      .map(([kind, x, y, size, flip = 1]) =>
        kind === "stag" ? stagAt(x, y, size, colour, flip) : bison(x, y, size, colour, SOOT, flip),
      )
      .join(""),
  )}</g>`;

export const bandsOn = (list, width, colour = CREAM) =>
  strokes(
    list.map(([x, y, turn, half]) => {
      const [dx, dy] = [Math.cos(turn) * half, Math.sin(turn) * half];
      return [x - dx, y - dy, dx * 2, dy * 2];
    }),
    width,
    colour,
  );

export const mirrored = (points, middle = 300) => [
  points,
  points.map(([x, y, width]) => [middle * 2 - x, y, width]),
];

export const fist = ({ at: [x, y], size = 1, turn = 0, flip = 1, skin, elbow, ...paints }) => {
  const { light, shade = SOOT, mark = CREAM } = paints;
  const [elbowX, elbowY] = elbow ?? [-230, 50];
  const finger = (points) => bulk([points], skin, { light, shade });
  const across = Math.atan2(elbowY, elbowX) + Math.PI / 2;
  return turned(
    {
      paint:
        bulk(
          [
            [
              [elbowX, elbowY, 74],
              [elbowX * 0.55, elbowY * 0.5, 62],
              [-46, 2, 50],
            ],
            [
              [-32, -20, 50],
              [-30, 22, 50],
            ],
          ],
          skin,
          { light, shade },
        ) +
        [33, 11, -11, -33]
          .map((level) =>
            finger([
              [-12, level, 23],
              [16, level - 2, 23],
              [32, level + 3, 19],
            ]),
          )
          .join("") +
        finger([
          [-36, -34, 28],
          [-8, -56, 23],
          [20, -60, 17],
        ]),
      lines: bandsOn(
        [0.4, 0.5, 0.6].map((part) => [elbowX * part, elbowY * part * 0.95, across, 23]),
        6,
        mark,
      ),
    },
    x,
    y,
    size,
    turn,
    flip,
  );
};
