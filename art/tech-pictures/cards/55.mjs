import { flame } from "../fire_and_stones.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
import {
  BLOOD,
  BONE,
  BRIGHT,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bandsOn, bulk, mirrored } from "../patches.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";
import { RUNNING, STANDING, posed } from "../small_parts.mjs";

const crossedTusks = () => {
  const tusk = [
    [84, 388, 70],
    [210, 330, 64],
    [330, 232, 54],
    [408, 124, 40],
    [420, 48, 24],
    [394, 6, 6],
  ];
  const [near, far] = mirrored(tusk);
  const horse = (x, y, look) =>
    placed(
      x,
      y,
      1,
      0,
      limbs(
        [
          [
            [-34, 0, 30],
            [0, 2, 28],
            [28, -4, 30],
          ],
          [
            [30, -8, 22],
            [48, -34, 16],
          ],
          [
            [48, -36, 16],
            [68, -26, 10],
          ],
          [
            [-38, 4, 13],
            [-42, 34, 8],
          ],
          [
            [-26, 6, 12],
            [-24, 36, 8],
          ],
          [
            [24, 4, 12],
            [22, 36, 8],
          ],
          [
            [34, 2, 12],
            [38, 34, 8],
          ],
          [
            [-48, -4, 7],
            [-60, 18, 5],
          ],
        ],
        CLAY,
      ),
      look,
    );
  return (
    spray(300, 190, 300, 210, "#b8864e", 0.65) +
    hand(48, 56, 0.58, -10, OCHRE) +
    hand(552, 56, 0.58, 10, OCHRE) +
    pigment(
      horse(74, 190, 1) +
        horse(526, 190, -1) +
        bulk([far], BONE, { light: STRAW, shade: SOOT }) +
        bulk([near], CREAM, { light: CHALK, shade: CLAY }) +
        bulk(
          [
            [
              [300, 34, 34],
              [300, 48, 34],
            ],
            [
              [300, 70, 24],
              [300, 96, 56],
              [300, 124, 50],
            ],
            [
              [284, 104, 30],
              [286, 116, 32],
            ],
            [
              [316, 104, 30],
              [314, 116, 32],
            ],
            [
              [300, 130, 56],
              [300, 158, 78],
              [300, 182, 62],
            ],
            [
              [288, 186, 32],
              [294, 214, 24],
              [298, 238, 12],
            ],
            [
              [312, 186, 32],
              [306, 214, 24],
              [302, 238, 12],
            ],
          ],
          RUST,
          { light: OCHRE, shade: BLOOD },
        ) +
        [252, 276, 300, 324, 348]
          .map((x, k) =>
            shaded(oval(x, 384 - (k % 2) * 8, 10, 13, STRAW), spray(x, 394, 12, 10, HIDE, 0.8)),
          )
          .join(""),
    ) +
    fineLines(
      bandsOn(
        [
          [120, 374, 1.1, 26],
          [140, 366, 1.1, 26],
          [160, 357, 1.1, 26],
          [480, 374, 2.04, 26],
          [460, 366, 2.04, 26],
          [440, 357, 2.04, 26],
        ],
        7,
        RED_OCHRE,
      ) +
        dots(
          [
            [212, 322],
            [234, 310],
            [388, 322],
            [366, 310],
          ],
          6,
          BLOOD,
        ) +
        stroke("M290 30H310M288 40H312M290 50H310M282 126Q300 136 318 126M300 178V232", 4, SOOT) +
        dots(
          [
            [80, 260],
            [106, 268],
            [132, 262],
            [468, 262],
            [494, 268],
            [520, 260],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const horsesFalling = () => {
  const horse = (x, y, size, turn, colour, mane) =>
    placed(
      x,
      y,
      size,
      turn,
      limbs(
        [
          [
            [-58, 0, 54],
            [0, 6, 48],
            [52, -4, 50],
          ],
          [
            [56, -12, 40],
            [88, -46, 28],
            [104, -66, 25],
          ],
          [
            [102, -66, 27],
            [128, -52, 20],
            [146, -42, 16],
          ],
          [
            [60, 10, 26],
            [96, 26, 16],
            [124, 14, 9],
          ],
          [
            [48, 14, 26],
            [70, 48, 15],
            [98, 58, 9],
          ],
          [
            [-64, 8, 32],
            [-92, 38, 17],
            [-124, 36, 9],
          ],
          [
            [-54, 14, 32],
            [-66, 52, 17],
            [-96, 66, 9],
          ],
        ],
        colour,
      ) +
        limbs(
          [
            [
              [-80, -10, 13],
              [-112, -28, 15],
              [-146, -20, 5],
            ],
            [
              [96, -80, 10],
              [94, -98, 4],
            ],
            [
              [92, -76, 13],
              [70, -52, 15],
              [48, -28, 9],
            ],
          ],
          mane,
        ) +
        dots([[112, -66]], 4, CREAM),
    );
  const torch = (x, y) =>
    posed({
      at: [x, y],
      size: 0.96,
      ...RUNNING,
      skin: COAL,
      pelt: "#c2401c",
      arms: [
        [
          [20, -30],
          [28, -50],
        ],
      ],
    }) +
    stroke(`M${x + 26} ${y - 40}L${x + 32} ${y - 74}`, 7, "#5a2410") +
    flame(x + 33, y - 70, 0.32, "#b8301a", "#e88a20", "#fff0b0");
  return (
    spray(420, 190, 230, 210, "#fbecc0", 0.7) +
    pigment(
      shaded(
        fill(
          "M-10 136C80 128 180 138 268 132L284 160 266 210 280 270 254 330 262 420H-10Z",
          "#7a3418",
        ),
        spray(120, 146, 170, 20, "#e8a860", 0.9) + spray(270, 280, 30, 140, "#3a140a", 0.8),
      ) +
        torch(30, 96) +
        torch(94, 94) +
        horse(262, 80, 0.8, 6, "#8c2a17", COAL) +
        horse(462, 162, 0.8, 46, "#2a120c", "#8c2a17") +
        horse(410, 336, 0.8, 172, "#a4481c", COAL) +
        fill("M262 420C320 384 420 372 610 384V420Z", "#5a2814") +
        limbs(
          [
            [
              [528, 380, 11],
              [584, 370, 11],
            ],
          ],
          "#f8f0dc",
        ) +
        [
          [524, 376],
          [524, 385],
          [588, 366],
          [588, 375],
        ]
          .map(([x, y]) => oval(x, y, 7, 6, "#f8f0dc"))
          .join(""),
    ) +
    fineLines(
      stroke(
        "M30 190C70 180 100 196 150 186M40 250C90 240 130 256 190 244M20 320C70 310 120 326 200 314M210 176 226 220 214 260M236 280 224 330",
        5,
        "#3a140a",
      ) +
        stroke(
          "M340 210V270M362 236V290M580 230V286M560 256V300M440 26V60M462 16V54",
          5,
          "#8c2a17",
        ),
    )
  );
};

const closingJaws = () => {
  const places = [-0.84, -0.67, -0.5, -0.33, -0.16].map((part) => part * Math.PI);
  const at = (angle, rx, ry) => [300 + Math.cos(angle) * rx, 214 + Math.sin(angle) * ry];
  const lines = [...places, ...places.map((angle) => -angle)];
  const jaw = (side) =>
    Array.from({ length: 9 }, (unused, k) => [
      ...at(side * Math.PI * (0.92 - k * 0.105), 252, 160),
      20 + 54 * Math.sin((k * Math.PI) / 8),
    ]);
  const warrior = (angle) => {
    const [x, y] = at(angle, 246, 146);
    const [tipX, tipY] = at(angle, 122, 72);
    return (
      limb(
        [
          [x, y - 14, 8],
          [tipX, tipY - 4, 8],
        ],
        SOOT,
      ) +
      placed(
        tipX,
        tipY - 4,
        1,
        (Math.atan2(204 - tipY, 300 - tipX) * 180) / Math.PI,
        fill("M-6-12 30 0-6 12Z", RED_OCHRE),
      ) +
      posed({
        at: [x, y],
        size: 1.12,
        ...STANDING,
        look: x < 300 ? 1 : -1,
        skin: COAL,
        pelt: CREAM,
        arms: [
          [
            [14, -22],
            [26, -16],
          ],
          [
            [-8, -16],
            [10, -12],
          ],
        ],
      })
    );
  };
  const trapped = [
    [262, 214],
    [300, 200],
    [338, 214],
    [280, 240],
    [322, 240],
  ];
  return (
    spray(300, 210, 170, 100, "#d8a878", 0.8) +
    hand(44, 48, 0.5, -10, BLOOD) +
    hand(556, 362, 0.5, 10, BLOOD) +
    pigment(
      limbs([jaw(1), jaw(-1)], RED_OCHRE) +
        lines.map(warrior).join("") +
        trapped
          .map(([x, y], k) =>
            posed({
              at: [x, y],
              size: 0.95,
              ...STANDING,
              look: k % 2 ? 1 : -1,
              skin: BRIGHT,
              pelt: SOOT,
              arms: [
                [
                  [14, -40],
                  [20, -58],
                ],
                [
                  [-12, -38],
                  [-16, -56],
                ],
              ],
            }),
          )
          .join(""),
    ) +
    fineLines(dots(around(26, 300, 214, 104, 66), 3.6, BLOOD))
  );
};

export const TECHS = {
  Ivory: { seed: 160, draw: crossedTusks },
  "Over Cliff Run": { seed: 161, draw: horsesFalling },
  Tactics: { seed: 162, draw: closingJaws },
};
