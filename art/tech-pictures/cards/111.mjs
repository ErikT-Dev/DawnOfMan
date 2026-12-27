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
import { farHerd, patch } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const cottonToCloth = () => {
  const boll = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      limb(
        [
          [0, 200, 11],
          [6, 110, 12],
          [0, 30, 12],
        ],
        HIDE,
      ) +
        [-64, -24, 24, 64]
          .map((lean) =>
            placed(
              0,
              34,
              1,
              lean,
              patch(
                "M-14 0C-22-30-10-58 0-72 10-58 22-30 14 0Z",
                CLAY,
                spray(-4, -40, 14, 30, OCHRE, 0.9),
              ),
            ),
          )
          .join("") +
        shaded(
          [
            [-34, -6, 36, 34],
            [34, -6, 36, 34],
            [0, -34, 40, 36],
            [0, 8, 40, 32],
          ]
            .map(([cx, cy, rx, ry]) => oval(cx, cy, rx, ry, CREAM))
            .join(""),
          spray(-14, -34, 60, 50, CHALK, 1) + spray(0, 44, 60, 20, CLAY, 0.8),
        ) +
        stroke("M-4-6Q-20-20-40-24M4-4Q20-20 42-22M0 0Q2 20-6 36", 4, CLAY),
    );
  const cloth =
    "M312 170C400 158 500 160 612 172V372C500 384 400 380 306 368 300 300 304 230 312 170Z";
  const stripes = [
    [196, 20, CREAM],
    [226, 9, BRIGHT],
    [262, 24, CREAM],
    [294, 9, BRIGHT],
    [328, 20, CREAM],
  ];
  return (
    spray(180, 150, 260, 190, "#a8683c", 0.6) +
    hand(560, 60, 0.54, 8, OCHRE) +
    farHerd(
      [
        ["stag", 440, 66, 0.28, -1],
        ["stag", 388, 78, 0.2, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      boll(84, 246, 0.86, -6) +
        boll(226, 204, 0.8, 10) +
        boll(104, 96, 1.02, -4) +
        patch(
          cloth,
          BLOOD,
          spray(400, 170, 180, 70, RUST, 0.9) + spray(460, 384, 220, 60, SOOT, 0.8),
        ) +
        within(
          fill(cloth, COAL),
          stripes
            .map(([y, width, colour]) =>
              limb(
                [
                  [300, y + 4, width],
                  [450, y - 6, width],
                  [620, y + 6, width],
                ],
                colour,
              ),
            )
            .join(""),
        ),
    ) +
    fineLines(
      stroke(
        "M140 74C210 50 280 90 316 172M136 100C200 110 270 130 312 196M262 188C280 200 296 210 310 224M264 206C280 230 296 244 308 258M122 236C190 270 250 290 306 296",
        5,
        CREAM,
      ) +
        strokes(
          Array.from({ length: 16 }, (unused, k) => [316 + k * 19, 374, (k % 3) - 1, 22]),
          5,
          CREAM,
        ) +
        dots(
          [
            [340, 246],
            [380, 244],
            [420, 242],
            [460, 242],
            [500, 243],
            [540, 245],
            [580, 248],
            [340, 312],
            [380, 311],
            [420, 309],
            [460, 309],
            [500, 310],
            [540, 312],
            [580, 314],
          ],
          4.4,
          OCHRE,
        ),
    )
  );
};

const twoUnderBlanket = () => {
  const sleeper = (y, skin, light, tail) =>
    patch(
      `M64 ${y - 6}C62 ${y - 52} 104 ${y - 66} 136 ${y - 50} 172 ${y - 44} 176 ${y + 44} 136 ${y + 52} ${tail} 62 ${y + 40} 64 ${y - 6}Z`,
      COAL,
      spray(90, y - 30, 30, 20, HIDE, 0.7),
    ) +
    shaded(oval(134, y, 45, 39, skin), spray(124, y - 6, 30, 26, light, 0.9)) +
    limb(
      [
        [168, y, 34],
        [214, y, 60],
      ],
      skin,
    );
  const blanket =
    "M186 104C300 78 460 84 566 116 590 180 590 270 568 338 460 372 300 376 184 350 200 270 200 190 186 104Z";
  const stripes = [
    [212, 26, CREAM],
    [256, 30, BRIGHT],
    [300, 24, COAL],
    [342, 30, CREAM],
    [388, 26, BLOOD],
    [430, 30, BRIGHT],
    [474, 24, COAL],
    [518, 32, CREAM],
    [562, 24, BLOOD],
  ];
  const lids = (y) =>
    stroke(
      `M120 ${y - 18}Q128 ${y - 10} 120 ${y - 2}M120 ${y + 4}Q128 ${y + 12} 120 ${y + 20}`,
      4,
      COAL,
    ) +
    stroke(`M154 ${y - 8}Q160 ${y} 154 ${y + 8}`, 4, BLOOD) +
    strokes(
      [
        [136, y - 26, 10, 0],
        [136, y + 26, 10, 0],
      ],
      4,
      CREAM,
    );
  return (
    spray(340, 220, 300, 200, "#c2662f", 0.6) +
    hand(48, 48, 0.5, -10, OCHRE) +
    farHerd(
      [
        ["stag", 300, 48, 0.22],
        ["stag", 344, 56, 0.17],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        "M24 92C200 72 440 70 590 96 600 200 600 300 588 372 420 396 180 396 22 372 12 280 14 180 24 92Z",
        SOOT,
        spray(300, 90, 280, 40, EARTH, 0.9),
      ) +
        patch(
          "M36 118C80 108 150 108 196 118V340C140 350 80 348 34 340Z",
          BONE,
          spray(80, 150, 90, 70, CHALK, 0.9),
        ) +
        sleeper(172, RUST, STRAW, `108 ${172 + 62}`) +
        sleeper(284, HIDE, CLAY, `108 ${284 + 62}`) +
        patch(blanket, RED_OCHRE) +
        shaded(
          within(
            fill(blanket, COAL),
            stripes
              .map(([x, width, colour]) =>
                limb(
                  [
                    [x - 16, 80, width],
                    [x + 6, 224, width],
                    [x - 14, 384, width],
                  ],
                  colour,
                ),
              )
              .join(""),
          ),
          spray(360, 160, 200, 50, CHALK, 0.35) +
            spray(360, 292, 200, 50, CHALK, 0.3) +
            spray(370, 228, 240, 26, SOOT, 0.7) +
            spray(370, 366, 260, 34, SOOT, 0.7),
        ) +
        limbs(
          [
            [
              [566, 170, 22],
              [590, 164, 17],
            ],
            [
              [566, 192, 22],
              [594, 192, 17],
            ],
          ],
          RUST,
        ) +
        limbs(
          [
            [
              [566, 266, 22],
              [592, 262, 17],
            ],
            [
              [566, 288, 22],
              [594, 290, 17],
            ],
          ],
          HIDE,
        ) +
        patch("M508 10C540 18 552 44 540 66 520 74 502 70 492 60 516 58 528 36 508 10Z", CREAM),
    ) +
    fineLines(
      lids(172) +
        lids(284) +
        dots(
          [
            [214, 130],
            [218, 180],
            [220, 224],
            [218, 270],
            [212, 318],
            [344, 116],
            [350, 170],
            [352, 224],
            [348, 280],
            [342, 334],
            [520, 130],
            [528, 180],
            [530, 224],
            [526, 270],
            [518, 316],
          ],
          6,
          BLOOD,
        ) +
        dots(
          [
            [120, 56],
            [190, 40],
            [240, 60],
            [400, 44],
            [450, 26],
            [580, 40],
            [570, 76],
            [160, 24],
          ],
          4.5,
          CREAM,
        ),
    )
  );
};

const treeOfFourSeasons = () => {
  const clump = (x, y, rx, ry, colour, light) =>
    shaded(oval(x, y, rx, ry, colour), spray(x - rx * 0.3, y - ry * 0.5, rx, ry, light, 0.95));
  const strip = (left, right, colour, light) =>
    patch(
      `M${left} -10H${right}C${right + 8} 120 ${right - 8} 280 ${right} 420H${left}C${left - 8} 280 ${left + 8} 120 ${left} -10Z`,
      colour,
      spray((left + right) / 2, 130, 90, 170, light, 0.9),
    );
  const fallen = (x, y, turn, colour) =>
    placed(x, y, 1, turn, fill("M-13 0C-6-9 6-9 13 0 6 9-6 9-13 0Z", colour));
  const tent = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      patch("M0-46 36 24H-36Z", colour, spray(-10, -10, 24, 40, CHALK, 0.6)) +
        fill("M0-12 11 24H-11Z", COAL) +
        strokes(
          [
            [0, -44, -8, -16],
            [0, -44, 8, -16],
          ],
          4,
          colour,
        ),
    );
  return (
    pigment(
      strip(16, 156, COAL, SOOT) +
        strip(156, 300, CLAY, STRAW) +
        strip(300, 446, BRIGHT, STRAW) +
        strip(446, 586, BLOOD, RED_OCHRE) +
        patch("M16 352C70 336 120 340 160 346V400H16Z", CHALK) +
        patch("M156 346C200 340 260 340 300 346V400H156Z", HIDE) +
        patch("M300 346C350 340 400 340 446 346V400H300Z", EARTH) +
        patch("M446 346C490 338 540 340 586 350V400H446Z", BRIGHT) +
        limbs(
          [
            [
              [300, 392, 80],
              [298, 330, 58],
              [299, 286, 52],
            ],
            [
              [296, 264, 34],
              [232, 206, 24],
              [214, 140, 14],
            ],
            [
              [304, 264, 34],
              [366, 204, 24],
              [384, 134, 14],
            ],
            [
              [290, 290, 30],
              [176, 240, 22],
              [96, 150, 13],
              [70, 92, 7],
            ],
            [
              [166, 236, 14],
              [90, 222, 10],
              [44, 190, 6],
            ],
            [
              [126, 190, 12],
              [132, 130, 9],
              [120, 78, 5],
            ],
            [
              [310, 290, 30],
              [424, 240, 22],
              [508, 160, 13],
            ],
            [
              [430, 236, 14],
              [520, 228, 9],
            ],
          ],
          SOOT,
        ) +
        limbs(
          [
            [
              [164, 226, 11],
              [98, 142, 10],
              [68, 84, 7],
            ],
            [
              [156, 226, 8],
              [90, 212, 8],
              [46, 182, 6],
            ],
            [
              [130, 172, 8],
              [128, 126, 7],
              [118, 74, 5],
            ],
          ],
          CHALK,
        ) +
        [
          [224, 74, 42, 34],
          [190, 128, 34, 28],
          [256, 122, 36, 32],
          [222, 176, 30, 22],
        ]
          .map(([x, y, rx, ry]) => clump(x, y, rx, ry, CREAM, CHALK))
          .join("") +
        [
          [374, 62, 52, 40],
          [342, 118, 38, 34],
          [406, 122, 40, 36],
          [376, 172, 40, 28],
        ]
          .map(([x, y, rx, ry]) => clump(x, y, rx, ry, COAL, HIDE))
          .join("") +
        [
          [510, 78, 40, 28],
          [478, 132, 28, 20],
          [548, 146, 30, 22],
        ]
          .map(([x, y, rx, ry]) => clump(x, y, rx, ry, OCHRE, STRAW))
          .join("") +
        [
          [470, 200, 20],
          [516, 214, -30],
          [560, 206, 40],
          [486, 262, -14],
          [540, 274, 24],
          [570, 316, -20],
          [466, 322, 30],
          [510, 330, -8],
        ]
          .map(([x, y, turn], k) => fallen(x, y, turn, k % 2 === 0 ? OCHRE : RUST))
          .join("") +
        tent(74, 356, 0.86, CLAY) +
        tent(538, 366, 0.86, CREAM),
    ) +
    fineLines(
      dots(
        [
          [40, 40],
          [92, 40],
          [140, 60],
          [36, 120],
          [66, 250],
          [110, 280],
          [40, 300],
          [136, 310],
          [96, 320],
        ],
        5,
        CHALK,
      ) +
        dots(
          [
            [212, 62],
            [236, 84],
            [182, 122],
            [200, 138],
            [250, 112],
            [266, 132],
            [220, 172],
            [212, 90],
          ],
          5.4,
          BLOOD,
        ) +
        dots(
          [
            [356, 52],
            [392, 70],
            [336, 110],
            [354, 130],
            [410, 110],
            [398, 134],
            [370, 172],
            [386, 48],
          ],
          6.4,
          RUST,
        ) +
        stroke("M276 380Q286 330 284 280M310 384Q316 330 310 280", 4, HIDE) +
        strokes(
          [
            [176, 340, 2, -12],
            [204, 340, 2, -12],
            [240, 340, 2, -12],
            [340, 340, 2, -14],
            [380, 340, 2, -14],
            [420, 342, 2, -14],
          ],
          4,
          COAL,
        ),
    )
  );
};

export const TECHS = {
  "Cotton Cloth": { seed: 328, draw: cottonToCloth },
  Blanket: { seed: 329, draw: twoUnderBlanket },
  "Seasonal Life": { seed: 330, draw: treeOfFourSeasons },
};
