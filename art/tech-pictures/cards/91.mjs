import { ground } from "../background.mjs";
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
  BONE,
  BRIGHT,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const billowingCloth = () => {
  const cloth =
    "M58 76C190 104 390 130 556 142 552 190 580 250 552 300 500 282 470 340 410 330 350 316 330 372 262 366 190 356 150 300 70 318 44 250 74 160 58 76Z";
  const inside = fill(cloth, COAL);
  return (
    spray(300, 220, 330, 190, "#a8683c", 0.7) +
    farHerd(
      [
        ["stag", 420, 52, 0.26],
        ["stag", 474, 62, 0.2],
      ],
      CLAY,
      0.6,
    ) +
    hand(548, 50, 0.5, 8, OCHRE) +
    pigment(
      limbs(
        [
          [
            [28, 40, 26],
            [36, 220, 28],
            [32, 420, 30],
          ],
          [
            [574, 100, 24],
            [578, 250, 26],
            [574, 420, 28],
          ],
        ],
        HIDE,
      ) +
        patch(
          cloth,
          CREAM,
          spray(150, 170, 60, 170, CHALK, 1) +
            spray(330, 200, 50, 180, CHALK, 1) +
            spray(500, 220, 40, 150, CHALK, 1),
        ) +
        within(
          inside,
          limbs(
            [
              [
                [108, 80, 8],
                [104, 200, 30],
                [116, 340, 40],
              ],
              [
                [236, 100, 8],
                [232, 220, 34],
                [214, 370, 46],
              ],
              [
                [424, 130, 8],
                [420, 230, 28],
                [440, 350, 40],
              ],
            ],
            BONE,
          ) +
            limbs(
              [
                [
                  [60, 294, 26],
                  [150, 282, 26],
                  [262, 340, 26],
                  [340, 324, 26],
                  [410, 302, 26],
                  [480, 292, 26],
                  [570, 268, 26],
                ],
              ],
              RED_OCHRE,
            ),
        ) +
        limb(
          [
            [14, 66, 9],
            [280, 108, 9],
            [590, 138, 9],
          ],
          OCHRE,
        ) +
        [
          [92, 82],
          [200, 100],
          [310, 116],
          [420, 128],
          [520, 136],
        ]
          .map(([x, y]) =>
            limb(
              [
                [x, y - 20, 13],
                [x + 2, y + 18, 11],
              ],
              BLOOD,
            ),
          )
          .join("") +
        limbs(
          [
            [
              [96, 394, 20],
              [196, 394, 20],
            ],
          ],
          CLAY,
        ) +
        limb(
          [
            [100, 376, 18],
            [190, 376, 18],
          ],
          CREAM,
        ) +
        limb(
          [
            [104, 360, 14],
            [186, 360, 14],
          ],
          RED_OCHRE,
        ),
    ) +
    fineLines(
      dots(
        [
          [92, 296],
          [150, 290],
          [206, 314],
          [262, 342],
          [330, 328],
          [400, 306],
          [470, 294],
          [536, 280],
        ],
        5,
        CREAM,
      ) +
        dots(
          [
            [250, 40],
            [280, 46],
            [310, 50],
          ],
          4,
          OCHRE,
        ),
    )
  );
};

const beatenFlax = () => {
  const woman = inPose("kneeling", {
    at: [442, 280],
    size: 1.32,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "bun",
    arms: [
      [
        [52, -118],
        [74, -168],
      ],
      [
        [60, -62],
        [104, -22],
      ],
    ],
  });
  const strands = [-26, -13, 0, 13, 26];
  return (
    spray(240, 200, 320, 200, "#f8e4a8", 0.55) +
    farHerd([
      ["bison", 76, 60, 0.5],
      ["stag", 170, 62, 0.28],
    ]) +
    pigment(
      patch(
        "M112 262C170 244 270 246 318 262L344 412H88Z",
        EARTH,
        spray(200, 262, 130, 30, CLAY, 0.9) + spray(230, 400, 160, 60, COAL, 0.8),
      ) +
        limbs(
          strands.map((lift) => [
            [44, 262 + lift * 1.5, 15],
            [100, 232 + lift, 17],
            [210, 234 + lift * 0.7, 18],
            [310, 246 + lift, 17],
            [376, 262 + lift * 1.6, 12],
          ]),
          CREAM,
        ) +
        limbs(
          strands
            .filter((unused, k) => k % 2 === 1)
            .map((lift) => [
              [50, 262 + lift * 1.5, 6],
              [100, 232 + lift, 8],
              [210, 234 + lift * 0.7, 8],
              [310, 246 + lift, 7],
            ]),
          OCHRE,
        ) +
        limb(
          [
            [102, 204, 17],
            [104, 262, 17],
          ],
          BLOOD,
        ) +
        woman.paint +
        limb(
          [
            [352, 52, 17],
            [300, 104, 18],
          ],
          HIDE,
        ) +
        bulk(
          [
            [
              [304, 98, 46],
              [226, 186, 66],
            ],
          ],
          HIDE,
          { light: CLAY, shade: SOOT },
        ) +
        patch("M26 336H86L78 400H34Z", RED_OCHRE, spray(44, 350, 26, 26, RUST, 0.9)) +
        strokes(
          [
            [44, 336, -8, -40],
            [56, 336, 2, -48],
            [68, 336, 10, -38],
          ],
          6,
          SOOT,
        ) +
        ground(402, EARTH),
    ) +
    fineLines(
      woman.lines +
        stroke("M128 300Q210 286 306 300M118 342Q210 328 316 344", 5, HIDE) +
        dots(
          [
            [150, 150],
            [176, 120],
            [130, 176],
            [324, 190],
            [340, 160],
            [206, 92],
          ],
          5,
          BLOOD,
        ) +
        strokes(
          [
            [166, 192, -22, -26],
            [196, 176, -12, -26],
            [282, 206, 18, -20],
          ],
          7,
          RED_OCHRE,
        ) +
        stroke("M34 366H78", 5, CREAM),
    )
  );
};

const flaxFlower = (x, y, size, turn) =>
  placed(
    x,
    y,
    size,
    turn,
    [0, 144, 288, 72, 216]
      .map((angle, k) =>
        placed(
          0,
          0,
          1,
          angle,
          patch(
            "M0-4C-16-22-42-50-34-78-20-94-8-84 0-88 10-84 22-94 34-78 42-50 16-22 0-4Z",
            k < 3 ? BONE : CHALK,
            spray(0, -10, 34, 40, BLOOD, 0.95) + spray(0, -70, 30, 24, CHALK, 0.8),
          ) + stroke("M0-22V-58M-6-22-15-50M6-22 15-50", 3, RED_OCHRE),
        ),
      )
      .join("") + oval(0, 0, 13, 13, OCHRE),
  );

const chalkFlowers = () => {
  const stems = [
    [
      [300, 420, 11],
      [292, 280, 10],
      [300, 130, 8],
    ],
    [
      [280, 420, 10],
      [200, 310, 9],
      [128, 176, 7],
    ],
    [
      [320, 420, 10],
      [404, 320, 9],
      [478, 200, 7],
    ],
    [
      [290, 420, 8],
      [240, 340, 7],
      [232, 246, 6],
    ],
    [
      [312, 420, 8],
      [366, 340, 7],
      [372, 262, 6],
    ],
  ];
  const leaves = [
    [176, 270, -60],
    [226, 344, 40],
    [246, 366, -50],
    [294, 230, 50],
    [292, 300, -45],
    [300, 340, 48],
    [430, 288, 58],
    [384, 346, -30],
    [350, 380, 55],
    [150, 216, 34],
    [462, 240, -30],
  ];
  return (
    spray(300, 160, 330, 200, "#e0a878", 0.55) +
    hand(46, 350, 0.6, -14, BLOOD) +
    farHerd([
      ["stag", 66, 260, 0.26],
      ["bison", 540, 330, 0.44],
    ]) +
    pigment(
      limbs(stems, SOOT) +
        leaves
          .map(([x, y, turn]) =>
            placed(
              x,
              y,
              1,
              turn,
              patch(
                "M0 4C-12-10-10-42 0-60 10-42 12-10 0 4Z",
                SOOT,
                spray(-4, -40, 10, 26, CLAY, 0.8),
              ),
            ),
          )
          .join("") +
        flaxFlower(126, 146, 0.86, -14) +
        flaxFlower(484, 164, 0.9, 12) +
        flaxFlower(300, 104, 1.14, 4) +
        [
          [232, 236],
          [372, 250],
        ]
          .map(([x, y]) =>
            shaded(
              oval(x, y, 21, 24, BRIGHT),
              spray(x - 6, y - 8, 18, 18, STRAW, 0.9) + spray(x + 8, y + 16, 20, 14, HIDE, 0.8),
            ),
          )
          .join("") +
        placed(
          560,
          50,
          1,
          -16,
          oval(-6, -16, 9, 16, CREAM) +
            oval(10, -15, 8, 14, CREAM) +
            shaded(oval(0, 4, 24, 14, OCHRE), stroke("M-8-12V20M6-12V20", 7, COAL)),
        ),
    ) +
    fineLines(
      dots(
        [
          [212, 230],
          [40, 60],
          [66, 44],
          [96, 36],
        ],
        3.6,
        CREAM,
      ) +
        stroke("M536 70Q520 96 506 92", 4, HIDE) +
        stroke("M232 218V254M372 232V268", 3, HIDE),
    )
  );
};

export const TECHS = {
  "Linen Cloth": { seed: 268, draw: billowingCloth },
  "Linen Making": { seed: 269, draw: beatenFlax },
  "Domestic Flax": { seed: 270, draw: chalkFlowers },
};
