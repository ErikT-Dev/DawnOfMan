import { COAL, fill, oval, stroke } from "./paint.mjs";
import { placed } from "./shapes.mjs";
import { rimmedLimbs } from "./small_parts.mjs";

const KERNEL = "M0 0C-15-10-15-32 0-46 15-32 15-10 0 0Z";

export const ear = (x, y, size, turn, colour, looks = {}) => {
  const { rows = 7, rim = COAL, light = "#fbe8b0", bristle = 90, fat = 1, step = 27 } = looks;
  const levels = Array.from({ length: rows }, (unused, k) => -k * step);
  const kernel = (level, side) =>
    placed(
      side * 9 * fat,
      level,
      fat,
      side * 30,
      fill(KERNEL, colour, `stroke="${rim}" stroke-width="6"`),
    );
  const top = levels[levels.length - 1] - step;
  return {
    paint: placed(
      x,
      y,
      size,
      turn,
      [...levels]
        .reverse()
        .map(
          (level) =>
            kernel(level, -1) +
            kernel(level, 1) +
            placed(
              0,
              level + 6,
              fat * 0.8,
              0,
              fill(KERNEL, colour, `stroke="${rim}" stroke-width="6"`),
            ),
        )
        .join("") +
        placed(0, top + 8, fat, 0, fill(KERNEL, colour, `stroke="${rim}" stroke-width="6"`)),
    ),
    lines: placed(
      x,
      y,
      size,
      turn,
      (bristle === 0
        ? ""
        : stroke(
            levels
              .flatMap((level) =>
                [-1, 1].map(
                  (side) =>
                    `M${side * 30 * fat} ${level - 38 * fat}Q${side * (36 * fat + bristle * 0.2)} ${level - 38 * fat - bristle * 0.5} ${side * (40 * fat + bristle * 0.5)} ${level - 38 * fat - bristle}`,
                ),
              )
              .join("") + `M0 ${top - 34 * fat}V${top - 34 * fat - bristle}`,
            4,
            colour,
          )) +
        levels
          .flatMap((level) =>
            [-1, 1].map((side) =>
              placed(side * 17 * fat, level - 19 * fat, fat, side * 30, oval(-3, 0, 3, 10, light)),
            ),
          )
          .join(""),
    ),
  };
};

const FLEECE = [
  [-84, -8, 30],
  [-66, -42, 32],
  [-28, -60, 34],
  [14, -62, 34],
  [54, -48, 33],
  [78, -14, 32],
  [70, 24, 30],
  [30, 38, 32],
  [-14, 40, 32],
  [-58, 28, 32],
  [0, -10, 62],
  [-44, -8, 44],
  [44, -8, 44],
];
const CURL = "a11 11 0 1 1 11 11a6 6 0 1 1 0-11";
export const sheep = (x, y, size, look, colours) => {
  const { wool, skin, curl } = colours;
  const cloud = (extra, colour) =>
    FLEECE.map(([atX, atY, r]) => oval(atX, atY, r + extra, r + extra, colour)).join("");
  return {
    paint: placed(
      x,
      y,
      size,
      0,
      rimmedLimbs(
        [-52, -26, 30, 56].map((atX) => [
          [atX, 40, 19],
          [atX, 112, 15],
        ]),
        skin,
      ) +
        cloud(6, COAL) +
        cloud(0, wool) +
        rimmedLimbs(
          [
            [
              [92, -56, 42],
              [122, -36, 36],
              [140, -18, 26],
            ],
            [
              [84, -70, 13],
              [62, -58, 17],
              [50, -46, 8],
            ],
          ],
          skin,
        ) +
        oval(84, -82, 24, 18, COAL) +
        oval(84, -82, 18, 12, wool),
      look,
    ),
    lines: placed(
      x,
      y,
      size,
      0,
      stroke(
        [
          [-78, -14],
          [-50, -44],
          [-14, -58],
          [24, -48],
          [-34, -8],
          [6, -18],
          [42, -10],
          [-58, 22],
          [-14, 26],
          [28, 24],
          [62, 20],
        ]
          .map(([atX, atY]) => `M${atX} ${atY}${CURL}`)
          .join(""),
        5,
        curl,
      ) +
        oval(112, -50, 6, 5, "#efe3c8") +
        oval(114, -50, 3, 3, COAL),
      look,
    ),
  };
};
