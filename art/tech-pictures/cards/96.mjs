import { ear } from "../field_parts.mjs";
import { lined, painted } from "../figures.mjs";
import {
  chance,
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
import { bulk, farHerd, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { jar } from "../trade_parts.mjs";

const strawsInTheJar = () => {
  const jar =
    "M232 96C236 120 226 138 196 160 150 200 142 270 170 330 184 372 214 400 236 404H364C386 400 416 372 430 330 458 270 450 200 404 160 374 138 364 120 368 96Z";
  const drinker = (x, y, look, skin, pelt, hair, size) =>
    inPose("sitting", {
      at: [x, y],
      size,
      look,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt,
      hair,
      arms: [
        [
          [40, -44],
          [66, -84],
        ],
        [
          [30, -34],
          [62, -66],
        ],
      ],
    });
  const back = [
    drinker(104, 166, 1, RUST, CREAM, "long", 0.8),
    drinker(496, 166, -1, RUST, CREAM, "short", 0.8),
  ];
  const front = [
    drinker(58, 330, 1, COAL, OCHRE, "bun", 1.02),
    drinker(542, 330, -1, COAL, OCHRE, "long", 1.02),
  ];
  return (
    spray(300, 200, 330, 210, "#c2662f", 0.6) +
    hand(44, 40, 0.5, -10, OCHRE) +
    hand(556, 40, 0.5, 10, OCHRE) +
    pigment(
      patch("M-10 384C150 372 450 372 610 386V420H-10Z", SOOT) +
        painted(back) +
        patch(
          jar,
          CREAM,
          spray(240, 200, 90, 90, CHALK, 1) + spray(400, 380, 130, 120, CLAY, 0.9),
        ) +
        within(
          fill(jar, COAL),
          limb(
            [
              [120, 236, 50],
              [300, 246, 50],
              [480, 236, 50],
            ],
            BLOOD,
          ) +
            limb(
              [
                [120, 300, 12],
                [300, 312, 12],
                [480, 300, 12],
              ],
              COAL,
            ) +
            limb(
              [
                [120, 172, 10],
                [300, 178, 10],
                [480, 172, 10],
              ],
              COAL,
            ),
        ) +
        shaded(oval(300, 96, 72, 22, BRIGHT), spray(300, 90, 60, 16, STRAW, 1)) +
        [
          [262, 88, 20],
          [290, 78, 24],
          [322, 80, 22],
          [344, 92, 16],
        ]
          .map(([x, y, r]) =>
            shaded(oval(x, y, r, r * 0.8, CHALK), spray(x + 4, y + 12, r, 10, BONE, 0.9)),
          )
          .join("") +
        painted(front) +
        limbs(
          [
            [
              [142, 72, 7],
              [200, 26, 7],
              [274, 82, 7],
            ],
            [
              [458, 72, 7],
              [400, 26, 7],
              [326, 82, 7],
            ],
            [
              [106, 214, 8],
              [150, 90, 8],
              [230, 40, 8],
              [288, 88, 8],
            ],
            [
              [494, 214, 8],
              [450, 90, 8],
              [370, 40, 8],
              [312, 88, 8],
            ],
          ],
          STRAW,
        ),
    ) +
    fineLines(
      lined([...back, ...front]) +
        stroke(
          "M160 246 190 224 220 250 250 230 280 258 310 232 340 256 370 230 400 250 440 224",
          7,
          CREAM,
        ) +
        dots(
          [
            [286, 50],
            [306, 34],
            [322, 54],
            [298, 14],
          ],
          6,
          CHALK,
        ) +
        dots(
          [
            [190, 340],
            [230, 352],
            [270, 358],
            [310, 360],
            [350, 356],
            [390, 346],
          ],
          6,
          RED_OCHRE,
        ),
    )
  );
};

const rakeOverTheMalt = () => {
  const raker = inPose("standing", {
    at: [118, 214],
    size: 1.12,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "bun",
    chest: [26, -74],
    head: [52, -132],
    arms: [
      [
        [70, -46],
        [116, -22],
      ],
      [
        [40, -16],
        [80, -4],
      ],
    ],
  });
  const heap =
    "M-10 310C60 270 150 280 240 292 330 300 340 214 420 196 500 180 570 214 610 260V420H-10Z";
  const sprout = ([x, y], k) => `M${x} ${y}q${k % 2 === 0 ? 8 : -8}-10 2-22`;
  const next = chance(23);
  const grains = Array.from({ length: 80 }, () => [next() * 600, 220 + next() * 190]);
  return (
    spray(430, 90, 230, 130, "#a8683c", 0.8) +
    farHerd([["stag", 60, 44, 0.24]], CLAY, 0.6) +
    hand(250, 48, 0.52, 6, OCHRE) +
    softly(
      [
        [
          [410, 190, 30],
          [390, 140, 26],
          [424, 90, 22],
          [404, 40, 8],
        ],
        [
          [486, 180, 32],
          [470, 124, 28],
          [506, 70, 22],
          [488, 16, 8],
        ],
        [
          [560, 200, 28],
          [546, 150, 24],
          [576, 100, 20],
          [562, 54, 8],
        ],
      ],
      BONE,
      4,
    ) +
    pigment(
      raker.paint +
        patch(
          heap,
          OCHRE,
          spray(440, 210, 130, 50, STRAW, 1) +
            spray(200, 300, 200, 26, STRAW, 0.8) +
            spray(300, 420, 360, 60, HIDE, 0.9),
        ) +
        limb(
          [
            [172, 188, 13],
            [262, 216, 13],
            [390, 262, 13],
          ],
          EARTH,
        ) +
        limb(
          [
            [376, 300, 15],
            [390, 262, 16],
            [408, 224, 15],
          ],
          SOOT,
        ) +
        strokes(
          [
            [378, 302, 26, 12],
            [384, 284, 28, 11],
            [392, 264, 28, 10],
            [400, 244, 28, 9],
            [408, 226, 26, 8],
          ],
          8,
          SOOT,
        ) +
        [
          [40, 356, 1],
          [106, 372, 0.84],
        ]
          .map(([x, y, size]) =>
            placed(
              x,
              y,
              size,
              0,
              patch(
                "M-16-52C-10-40-14-34-22-26-50-6-42 42 0 42S50-6 22-26C14-34 10-40 18-52Z",
                HIDE,
                spray(-14, -6, 26, 26, CLAY, 1),
              ) +
                limb(
                  [
                    [-15, -36, 8],
                    [15, -36, 8],
                  ],
                  CREAM,
                ),
            ),
          )
          .join(""),
    ) +
    fineLines(
      raker.lines +
        within(
          fill(heap, COAL),
          strokes(
            grains.map(([x, y]) => [x, y, 7, 2]),
            5,
            CREAM,
          ) +
            stroke(
              grains
                .filter((unused, k) => k % 2 === 0)
                .map(sprout)
                .join(""),
              3.6,
              SOOT,
            ),
        ) +
        stroke("M250 330Q300 322 356 300M236 350Q300 344 366 316", 4, HIDE),
    )
  );
};

const barleyFan = () => {
  const ear = ([x, y, size, turn], k) => {
    const [dark, light] = k % 2 === 0 ? [CLAY, OCHRE] : [OCHRE, STRAW];
    const levels = [0, 1, 2, 3, 4, 5];
    return placed(
      x,
      y,
      size,
      turn,
      strokes(
        [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((side) => [
          side * 4,
          -70,
          side * 17,
          -108 + Math.abs(side) * 5,
        ]),
        4,
        STRAW,
      ) +
        levels
          .map((level) =>
            [-1, 1]
              .map((side) =>
                shaded(
                  oval(
                    side * 12,
                    -level * 17,
                    10,
                    14,
                    level % 2 === 0 ? dark : light,
                    `transform="rotate(${side * 24} ${side * 12} ${-level * 17})"`,
                  ),
                  spray(side * 13, -level * 17 - 7, 12, 9, CHALK, 0.6) +
                    spray(side * 6, -level * 17 + 10, 11, 9, HIDE, 0.8),
                ),
              )
              .join(""),
          )
          .join("") +
        oval(0, -102, 8, 14, light),
    );
  };
  const ears = [
    [152, 232, 0.86, -62],
    [206, 176, 0.88, -32],
    [300, 152, 0.94, 0],
    [394, 176, 0.88, 32],
    [448, 232, 0.86, 62],
  ];
  return (
    spray(300, 220, 320, 200, "#f8e4a8", 0.4) +
    pigment(
      patch(
        "M28 300C6 150 120-10 300-8S594 150 572 300C520 330 420 300 360 350 330 372 270 372 240 350 180 300 80 330 28 300Z",
        SOOT,
        spray(300, 220, 220, 150, HIDE, 0.8),
      ) +
        limbs(
          [
            ...ears.map(([x, y]) => [
              [x, y + 8, 7],
              [300 + (x - 300) * 0.4, 250, 9],
              [300 + (x - 300) * 0.06, 320, 11],
            ]),
            ...[-70, -36, 0, 36, 70].map((lean) => [
              [300 + lean * 0.12, 320, 11],
              [300 + lean, 398, 9],
            ]),
          ],
          BRIGHT,
        ) +
        ears.map(ear).join("") +
        bulk(
          [
            [
              [266, 318, 34],
              [334, 318, 34],
            ],
          ],
          RED_OCHRE,
          { light: RUST, shade: BLOOD },
        ) +
        limbs(
          [
            [
              [96, 376, 5],
              [94, 400, 5],
            ],
            [
              [116, 376, 5],
              [118, 400, 5],
            ],
          ],
          HIDE,
        ) +
        bulk(
          [
            [
              [44, 376, 16],
              [92, 358, 46],
              [128, 344, 34],
            ],
            [
              [132, 342, 28],
              [146, 326, 26],
            ],
          ],
          HIDE,
          { light: CLAY },
        ) +
        limb(
          [
            [156, 328, 9],
            [170, 332, 4],
          ],
          RED_OCHRE,
        ) +
        patch("M452 340H564L552 402H464Z", BLOOD, spray(480, 350, 40, 30, RUST, 1)) +
        shaded(oval(508, 340, 58, 16, STRAW), spray(500, 332, 50, 12, CREAM, 1)),
    ) +
    fineLines(
      oval(148, 324, 5, 4, CREAM) +
        dots([[149, 324]], 2.6, COAL) +
        strokes(
          [
            [70, 356, 10, 12],
            [88, 350, 10, 12],
            [106, 346, 10, 12],
          ],
          5,
          CREAM,
        ) +
        stroke("M262 312H338M264 326H336", 4, CREAM) +
        stroke("M462 366H556", 6, CREAM) +
        dots(
          [
            [486, 338],
            [504, 334],
            [522, 340],
            [538, 336],
          ],
          4,
          HIDE,
        ) +
        dots(
          [
            [52, 270],
            [70, 220],
            [100, 160],
            [548, 270],
            [530, 220],
            [500, 160],
          ],
          4,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Beer: { seed: 283, draw: strawsInTheJar },
  "Malting Grain": { seed: 284, draw: rakeOverTheMalt },
  "Domestic Barley": { seed: 285, draw: barleyFan },
};
