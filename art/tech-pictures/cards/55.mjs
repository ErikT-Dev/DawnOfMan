import { flame } from "../fire_and_stones.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  fineLines,
} from "../paint.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { posed, RUNNING, STANDING } from "../small_parts.mjs";

const crossedTusks = () => {
  const tusk = [
    [70, 380, 62],
    [190, 356, 60],
    [330, 276, 52],
    [430, 160, 38],
    [444, 64, 22],
    [404, 14, 6],
  ];
  const other = tusk.map(([x, y, width]) => [600 - x, y, width]);
  const paintTusk = (points, glowX) =>
    limb(
      points.map(([x, y, width]) => [x, y, width + 11]),
      "#1c100c",
    ) +
    shaded(
      limb(points, "#f4e8cc"),
      spray(glowX, 330, 190, 60, "#b07c44", 0.75) + spray(300, 230, 90, 60, "#fffaf0", 0.7),
    );
  const goddess = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      shaded(
        oval(0, -44, 13, 15, "#f0dcb0") +
          oval(0, -12, 25, 20, "#f0dcb0") +
          oval(0, 16, 30, 24, "#f0dcb0") +
          fill("M-22 24H22L8 66H-8Z", "#f0dcb0"),
        spray(16, 10, 16, 50, "#a8703c", 0.8),
      ) + stroke("M0 34V60M-10-6Q0 6 10-6", 3.4, "#5a2c14"),
    );
  return (
    spray(300, 200, 310, 210, "#c2602c", 0.65) +
    hand(48, 60, 0.58, -10, "#d8a04c") +
    hand(552, 60, 0.58, 10, "#d8a04c") +
    pigment(
      paintTusk(other, 470) +
        paintTusk(tusk, 130) +
        goddess(300, 124, 1.15) +
        [
          [88, 226, 1],
          [512, 226, -1],
        ]
          .map(([x, y, look]) =>
            placed(
              x,
              y,
              1,
              0,
              limbs(
                [
                  [
                    [-34, -4, 26],
                    [0, -8, 25],
                    [30, -6, 25],
                  ],
                  [
                    [30, -10, 19],
                    [44, -34, 14],
                    [58, -30, 9],
                  ],
                  [
                    [-36, 4, 12],
                    [-38, 34, 8],
                  ],
                  [
                    [-22, 4, 12],
                    [-20, 34, 8],
                  ],
                  [
                    [24, 4, 12],
                    [22, 34, 8],
                  ],
                  [
                    [36, 2, 12],
                    [40, 34, 8],
                  ],
                ],
                "#f0dcb0",
              ),
              look,
            ),
          )
          .join(""),
    ) +
    fineLines(
      stroke("M96 356 104 394M116 352 124 392M136 348 146 386", 6, "#8c2a17") +
        stroke("M504 356 496 394M484 352 476 392M464 348 454 386", 6, "#8c2a17") +
        dots(
          [
            [200, 352],
            [232, 338],
            [262, 322],
            [400, 352],
            [368, 338],
          ],
          6,
          "#8c2a17",
        ) +
        stroke("M400 200 424 214M410 182 434 194M200 200 176 214M190 182 166 194", 5, "#8c2a17"),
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
  const warrior = (x, y, turn, pelt) =>
    placed(
      x,
      y,
      1.3,
      turn,
      posed({
        at: [0, 0],
        ...RUNNING,
        skin: "#7a2414",
        pelt,
        arms: [
          [
            [18, -20],
            [26, -26],
          ],
        ],
      }) +
        stroke("M-14-26 48-26", 5.5, "#2a120a") +
        fill("M44-35 66-26 44-17Z", "#c2301c"),
    );
  const upper = [
    [52, 146, -26],
    [150, 106, -16],
    [262, 84, 0],
    [374, 96, 16],
    [474, 140, 34],
  ];
  const lower = upper.map(([x, y, turn]) => [x, 440 - y, -turn]);
  const trapped = [
    [282, 214],
    [326, 196],
    [372, 212],
    [306, 250],
    [350, 252],
  ];
  return (
    spray(330, 214, 190, 110, "#f0b060", 0.95) +
    pigment(
      [...upper, ...lower]
        .map(([x, y, turn], k) => warrior(x, y, turn, k % 2 ? CREAM : "#e8b050"))
        .join("") +
        trapped
          .map(([x, y], k) =>
            posed({
              at: [x, y],
              size: 0.9,
              ...STANDING,
              look: k % 2 ? 1 : -1,
              skin: COAL,
              pelt: "#1f6a70",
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
    )
  );
};

export const TECHS = {
  Ivory: { seed: 160, draw: crossedTusks },
  "Over Cliff Run": { seed: 161, draw: horsesFalling },
  Tactics: { seed: 162, draw: closingJaws },
};
