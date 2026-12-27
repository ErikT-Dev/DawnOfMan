import { oval, spray, stroke } from "./paint.mjs";
import { CHALK, COAL, CREAM, HIDE, SOOT } from "./palette.mjs";
import { bulk } from "./patches.mjs";
import { limb, limbs, placed, within } from "./shapes.mjs";

const FLEECE = [
  [
    [-40, 0, 58],
    [0, 4, 66],
    [38, -2, 58],
  ],
  ...[
    [-52, -18, 32],
    [-26, -28, 36],
    [4, -30, 36],
    [32, -26, 34],
    [54, -12, 32],
    [-60, 8, 30],
    [-34, 24, 30],
    [0, 28, 30],
    [32, 22, 30],
  ].map(([x, y, width]) => [
    [x, y, width],
    [x + 1, y, width],
  ]),
];
const CURLS =
  "M-48-14q8-10 14 0M-22-22q8-10 14 0M6-20q8-10 14 0M32-14q8-10 14 0M-36 6q8-10 14 0M-8 2q8-10 14 0M20 6q8-10 14 0M-22 24q8-10 14 0M8 24q8-10 14 0";

export const woolly = (
  x,
  y,
  size,
  look,
  colour,
  { light = CHALK, shade = HIDE, curl = HIDE, dark = COAL } = {},
) =>
  placed(
    x,
    y,
    size,
    0,
    limbs(
      [-34, -20, 22, 36].map((leg) => [
        [leg, 24, 13],
        [leg - 2, 62, 9],
      ]),
      dark,
    ) +
      bulk(FLEECE, colour, { light, shade }) +
      stroke(CURLS, 3.6, curl) +
      limbs(
        [
          [
            [54, -22, 30],
            [70, -14, 25],
            [86, 0, 16],
          ],
          [
            [56, -28, 12],
            [40, -20, 9],
          ],
        ],
        dark,
      ) +
      oval(71, -18, 3.4, 3, CREAM),
    look,
  );

export const grazer = (
  x,
  y,
  size,
  look,
  colour,
  { light, shade = SOOT, far = HIDE, horns = CREAM, spot } = {},
) => {
  const trunk = [
    [
      [-50, -4, 48],
      [-6, 2, 52],
      [38, -6, 54],
    ],
    [
      [40, -14, 42],
      [68, -30, 28],
    ],
    [
      [66, -36, 28],
      [96, -16, 15],
    ],
    [
      [-54, 4, 34],
      [-52, 34, 14],
      [-54, 66, 10],
    ],
    [
      [42, 6, 30],
      [46, 36, 13],
      [44, 66, 10],
    ],
  ];
  return placed(
    x,
    y,
    size,
    0,
    limbs(
      [
        [
          [-38, 8, 26],
          [-34, 64, 9],
        ],
        [
          [28, 10, 24],
          [28, 64, 9],
        ],
      ],
      far,
    ) +
      limb(
        [
          [-70, -14, 7],
          [-84, 14, 5],
          [-80, 34, 9],
        ],
        far,
      ) +
      bulk(trunk, colour, { light, shade }) +
      (spot === undefined
        ? ""
        : within(
            limbs(trunk, COAL),
            spray(-12, -10, 40, 34, spot, 1) + oval(-12, -8, 24, 18, spot),
          )) +
      limb(
        [
          [62, -48, 9],
          [66, -72, 8],
          [84, -84, 4],
        ],
        horns,
      ) +
      oval(74, -36, 3.4, 3, light),
    look,
  );
};
