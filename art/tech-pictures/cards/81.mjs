import { openHand } from "../figures.mjs";
import {
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
  shaded,
  spray,
  stroke,
  strokes,
} from "../paint.mjs";
import {
  BLOOD,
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
import { bulk, farHerd, grass, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const bristledEar = () => {
  const kernels = Array.from({ length: 8 }, (unused, k) => [
    [280, 86 + k * 32, -24],
    [320, 86 + k * 32, 24],
  ]).flat();
  const kernel = (x, y, turn, colour, light, shade) =>
    placed(
      x,
      y,
      1.36,
      turn,
      patch(
        "M0-28C20-12 20 12 0 26-20 12-20-12 0-28Z",
        colour,
        spray(-4, -10, 14, 18, light, 0.95) + spray(4, 22, 20, 12, shade, 0.9),
      ),
    );
  const small = [
    [44, 206],
    [96, 178],
    [150, 212],
    [452, 212],
    [504, 178],
    [558, 206],
  ];
  const sparrow = (x, y, look) =>
    placed(
      x,
      y,
      1,
      0,
      bulk(
        [
          [
            [-30, 4, 20],
            [0, 0, 38],
            [24, -14, 28],
          ],
          [
            [-34, 2, 14],
            [-60, -8, 12],
          ],
        ],
        COAL,
        { light: HIDE, shade: COAL },
      ) + fill("M34-20 52-12 34-8Z", OCHRE),
      look,
    );
  return (
    spray(300, 180, 240, 210, "#6a3018", 0.85) +
    hand(48, 56, 0.54, -10, BLOOD) +
    hand(552, 56, 0.54, 10, BLOOD) +
    pigment(
      patch(
        "M-10 346C120 334 220 352 330 342S520 336 610 346V420H-10Z",
        SOOT,
        spray(300, 350, 300, 20, HIDE, 0.8),
      ) +
        limbs(
          small.map(([x, y]) => [
            [x, y, 6],
            [x + 3, 352, 7],
          ]),
          OCHRE,
        ) +
        small
          .flatMap(([x, y]) =>
            [0, 1, 2, 3].flatMap((k) =>
              [-1, 1].map((side) =>
                placed(
                  x + side * 8,
                  y + k * 19 - 34,
                  1,
                  side * 28,
                  oval(0, 0, 6.5, 12, k % 2 ? OCHRE : STRAW),
                ),
              ),
            ),
          )
          .join("") +
        limb(
          [
            [300, 330, 13],
            [298, 420, 16],
          ],
          OCHRE,
        ) +
        bulk(
          [
            [
              [300, 390, 14],
              [240, 350, 30],
              [190, 356, 20],
              [160, 378, 6],
            ],
          ],
          CLAY,
          { light: STRAW, shade: HIDE },
        ) +
        bulk(
          [
            [
              [300, 390, 14],
              [360, 350, 30],
              [410, 356, 20],
              [440, 378, 6],
            ],
          ],
          CLAY,
          { light: STRAW, shade: HIDE },
        ) +
        limbs(
          kernels.flatMap(([x, y, turn]) =>
            y < 320
              ? [
                  [
                    [x + turn * 0.5, y - 24, 8],
                    [x + turn * 2.6, y - 90, 7],
                    [x + turn * 4.6, y - 150, 5],
                  ],
                ]
              : [],
          ),
          STRAW,
        ) +
        kernels
          .map(([x, y, turn], k) =>
            kernel(x, y, turn, k % 4 < 2 ? CREAM : OCHRE, k % 4 < 2 ? CHALK : STRAW, HIDE),
          )
          .join("") +
        kernel(300, 48, 0, CREAM, CHALK, HIDE) +
        sparrow(104, 324, 1) +
        sparrow(500, 324, -1),
    ) +
    fineLines(
      strokes(
        [
          [20, 370, 110, 4],
          [150, 384, 80, -2],
          [350, 384, 90, 4],
          [470, 372, 110, -2],
          [40, 398, 130, 0],
          [420, 400, 140, 0],
        ],
        6,
        CLAY,
      ) +
        dots(
          [
            [130, 306],
            [474, 306],
          ],
          4,
          CREAM,
        ) +
        dots(
          [
            [152, 340],
            [168, 346],
            [440, 344],
            [426, 338],
          ],
          5,
          STRAW,
        ),
    )
  );
};

const seedsIntoFurrow = () => {
  const sower = openHand({
    at: [176, 98],
    size: 1.08,
    turn: 122,
    flip: -1,
    skin: RED_OCHRE,
    light: RUST,
    long: 260,
  });
  const seeds = [
    [318, 214, 20],
    [350, 238, -20],
    [316, 254, 40],
    [346, 282, 10],
    [320, 304, -30],
    [340, 330, 20],
    [366, 206, 50],
    [330, 356, 0],
  ];
  const sprout = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [0, 30, 8],
          [2, 0, 7],
        ],
        HIDE,
      ) +
        patch("M2 2C-10-28-36-34-52-24-44-4-20 8 2 2Z", COAL, spray(-34, -20, 20, 14, CLAY, 0.8)) +
        patch("M2 2C14-28 40-34 56-24 48-4 24 8 2 2Z", COAL, spray(38, -20, 20, 14, CLAY, 0.8)),
    );
  return (
    spray(280, 180, 300, 190, "#d8b088", 0.65) +
    hand(48, 230, 0.56, -10, BLOOD) +
    farHerd([
      ["stag", 130, 224, 0.26],
      ["stag", 400, 50, 0.22, -1],
    ]) +
    pigment(
      patch(
        "M-10 300C80 288 170 304 236 296 270 302 286 372 332 374S386 304 420 296C490 304 550 290 610 298V420H-10Z",
        SOOT,
        spray(120, 300, 160, 24, HIDE, 0.95) +
          spray(500, 300, 140, 24, HIDE, 0.95) +
          spray(330, 420, 200, 40, COAL, 0.9),
      ) +
        sprout(70, 272, 0.8) +
        sprout(172, 276, 0.66) +
        sprout(432, 274, 0.66) +
        limb(
          [
            [518, 180, 14],
            [522, 318, 15],
          ],
          HIDE,
        ) +
        limb(
          [
            [430, 156, 12],
            [518, 150, 14],
            [604, 142, 12],
          ],
          HIDE,
        ) +
        patch(
          "M466 134 570 128 588 246 562 230 544 252 520 234 496 254 476 234 450 248Z",
          OCHRE,
          spray(490, 160, 40, 50, STRAW, 0.9) + spray(540, 250, 70, 30, HIDE, 0.8),
        ) +
        shaded(oval(518, 96, 34, 38, CLAY), spray(506, 86, 24, 24, STRAW, 0.9)) +
        patch("M462 78C490 66 548 64 576 74L550 62C546 20 494 20 488 64Z", COAL) +
        sower.paint +
        seeds
          .map(([x, y, turn]) =>
            oval(x, y, 9, 13, y > 300 ? STRAW : BRIGHT, `transform="rotate(${turn} ${x} ${y})"`),
          )
          .join(""),
    ) +
    fineLines(
      sower.lines +
        dots(
          [
            [506, 94],
            [530, 92],
          ],
          5,
          COAL,
        ) +
        stroke("M504 114H532", 5, COAL) +
        stroke("M470 170 566 164M462 200 576 194", 7, BLOOD) +
        strokes(
          [
            [428, 156, -14, -12],
            [428, 156, -16, 2],
            [428, 156, -10, 14],
            [602, 142, 12, -12],
          ],
          5,
          HIDE,
        ) +
        strokes(
          [
            [20, 330, 160, 4],
            [60, 360, 180, 4],
            [30, 390, 220, 0],
            [440, 332, 140, -4],
            [420, 364, 160, 0],
            [380, 394, 200, -2],
          ],
          6,
          CLAY,
        ),
    )
  );
};

const layeredForest = () => {
  const clump = ([x, y, wide, tall], colour, light) =>
    shaded(
      oval(x, y, wide, tall, colour),
      spray(x - wide * 0.3, y - tall * 0.4, wide * 0.8, tall * 0.7, light, 0.8) +
        spray(x + 8, y + tall, wide, tall * 0.7, COAL, 0.8),
    );
  const left = [
    [50, 112, 42, 27],
    [234, 112, 42, 27],
    [84, 58, 42, 27],
    [202, 58, 42, 27],
    [142, 30, 42, 26],
  ];
  const right = [
    [358, 124, 36, 24],
    [500, 116, 34, 23],
    [384, 74, 37, 25],
    [484, 68, 36, 24],
    [434, 48, 36, 24],
  ];
  const trunk = (x, y, size) =>
    limbs(
      [
        [
          [0, 20, 27],
          [0, 80, 27],
          [0, 170, 38],
        ],
        [
          [-2, 40, 20],
          [-40, 14, 14],
          [-78, -2, 9],
        ],
        [
          [2, 40, 20],
          [40, 14, 14],
          [78, -2, 9],
        ],
        [
          [-2, 24, 18],
          [-26, -22, 13],
          [-48, -46, 8],
        ],
        [
          [2, 24, 18],
          [26, -22, 13],
          [48, -46, 8],
        ],
        [
          [0, 20, 16],
          [0, -74, 8],
        ],
        [
          [0, 160, 30],
          [-40, 200, 16],
          [-78, 232, 6],
        ],
        [
          [0, 160, 30],
          [6, 210, 14],
          [-4, 250, 5],
        ],
        [
          [0, 160, 30],
          [44, 200, 16],
          [80, 230, 6],
        ],
      ].map((points) => points.map(([dx, dy, w]) => [x + dx * size, y + dy * size, w * size])),
      CREAM,
    );
  const root = (x, turn) =>
    placed(
      x,
      330,
      1,
      turn,
      patch(
        "M-16-4C-10-14 10-14 16-4 14 22 6 44 0 60-6 44-14 22-16-4Z",
        OCHRE,
        spray(-4, 4, 12, 26, STRAW, 0.9),
      ) +
        limbs(
          [
            [
              [0, -8, 7],
              [-12, -34, 5],
            ],
            [
              [0, -8, 7],
              [2, -40, 5],
            ],
            [
              [0, -8, 7],
              [14, -34, 5],
            ],
          ],
          CLAY,
        ),
    );
  const pruner = inPose("standing", {
    at: [560, 238],
    size: 0.58,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [34, -108],
        [62, -150],
      ],
      [
        [38, -60],
        [70, -92],
      ],
    ],
  });
  const fruit = [
    [40, 110],
    [64, 118],
    [84, 56],
    [142, 28],
    [202, 58],
    [236, 112],
    [358, 122],
    [384, 74],
    [434, 48],
    [484, 68],
    [500, 116],
  ];
  return (
    spray(300, 200, 320, 200, "#c2662f", 0.65) +
    hand(300, 48, 0.5, -10, OCHRE) +
    pigment(
      patch(
        "M-10 294C100 284 220 302 330 292S520 286 610 296V420H-10Z",
        SOOT,
        spray(300, 298, 320, 20, HIDE, 0.8) + spray(300, 420, 320, 40, COAL, 0.9),
      ) +
        trunk(142, 122, 1.02) +
        trunk(436, 146, 0.88) +
        left.map((at) => clump(at, SOOT, CLAY)).join("") +
        right.map((at) => clump(at, COAL, HIDE)).join("") +
        fruit.map(([x, y], k) => oval(x, y, 11, 11, k < 6 ? OCHRE : RUST)).join("") +
        limb(
          [
            [196, 290, 8],
            [160, 250, 8],
            [128, 210, 8],
            [158, 172, 7],
            [136, 136, 6],
          ],
          HIDE,
        ) +
        [
          [180, 262],
          [136, 232],
          [122, 196],
          [160, 184],
          [128, 152],
        ]
          .map(([x, y]) => oval(x, y, 11, 8, BLOOD))
          .join("") +
        clump([290, 262, 46, 30], COAL, CLAY) +
        [
          [270, 256],
          [294, 246],
          [312, 264],
        ]
          .map(([x, y]) => oval(x, y, 9, 9, CREAM))
          .join("") +
        root(270, 6) +
        root(318, -6) +
        pruner.paint,
    ) +
    fineLines(
      pruner.lines +
        stroke("M524 152 510 130", 6, STRAW) +
        [
          [286, 130],
          [322, 158],
          [344, 116],
        ]
          .map(
            ([x, y]) =>
              oval(x, y, 9, 6, OCHRE) +
              strokes(
                [
                  [x - 2, y - 7, -7, -10],
                  [x + 3, y - 7, 7, -10],
                ],
                5,
                CREAM,
              ) +
              stroke(`M${x} ${y - 6}V${y + 6}`, 4, COAL),
          )
          .join("") +
        strokes(
          [
            [20, 332, 40, 0],
            [360, 390, 50, 0],
            [540, 350, 40, 0],
            [200, 396, 40, 0],
            [26, 384, 30, 0],
          ],
          5,
          CLAY,
        ) +
        dots(
          [
            [350, 344],
            [548, 384],
            [220, 350],
            [40, 356],
          ],
          6,
          HIDE,
        ) +
        grass(8, 296, COAL),
    )
  );
};

export const TECHS = {
  "Domestic Grain": { seed: 238, draw: bristledEar },
  Planting: { seed: 239, draw: seedsIntoFurrow },
  "Forest Gardening": { seed: 240, draw: layeredForest },
};
