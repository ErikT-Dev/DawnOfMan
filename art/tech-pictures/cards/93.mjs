import { grazer } from "../flock.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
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
import { bulk, farHerd, grass, hairs, patch } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const strutter = () => {
  const plumes = [
    [
      [
        [196, 250, 34],
        [120, 150, 40],
        [40, 170, 30],
        [16, 240, 8],
      ],
      COAL,
    ],
    [
      [
        [200, 236, 36],
        [130, 100, 44],
        [44, 84, 32],
        [6, 130, 8],
      ],
      CREAM,
    ],
    [
      [
        [208, 226, 36],
        [156, 66, 44],
        [84, 24, 32],
        [30, 36, 8],
      ],
      BLOOD,
    ],
    [
      [
        [218, 222, 34],
        [190, 60, 40],
        [140, 4, 28],
        [90, -14, 8],
      ],
      COAL,
    ],
    [
      [
        [204, 262, 28],
        [130, 210, 30],
        [78, 248, 22],
        [66, 300, 7],
      ],
      OCHRE,
    ],
  ];
  const body = [
    [
      [206, 254, 84],
      [268, 270, 124],
      [332, 226, 100],
    ],
    [
      [330, 230, 92],
      [356, 160, 60],
      [362, 112, 46],
    ],
  ];
  const wing = [
    [
      [322, 244, 50],
      [262, 268, 66],
      [196, 268, 30],
    ],
  ];
  const chicken = (x, y, size, look, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      limbs(
        [
          [
            [-8, 30, 6],
            [-8, 58, 6],
          ],
          [
            [10, 30, 6],
            [10, 58, 6],
          ],
        ],
        HIDE,
      ) +
        limbs(
          [
            [
              [42, -46, 12],
              [44, -60, 8],
            ],
            [
              [34, -48, 9],
              [32, -58, 7],
            ],
          ],
          BLOOD,
        ) +
        bulk(
          [
            [
              [-58, -20, 18],
              [-24, 8, 52],
              [18, 10, 56],
            ],
            [
              [20, 4, 44],
              [40, -34, 26],
            ],
          ],
          colour,
          { light, shade: HIDE },
        ) +
        limb(
          [
            [50, -34, 10],
            [64, -30, 4],
          ],
          OCHRE,
        ),
      look,
    );
  return (
    spray(280, 220, 300, 200, "#e0a878", 0.6) +
    hand(560, 46, 0.56, 8, BLOOD) +
    farHerd([["stag", 470, 60, 0.26]]) +
    pigment(
      patch(
        "M-10 374C150 360 440 366 610 376V420H-10Z",
        EARTH,
        spray(300, 380, 280, 16, HIDE, 0.9),
      ) +
        plumes.map(([points, colour]) => limb(points, colour)).join("") +
        limbs(
          [
            [
              [258, 318, 24],
              [252, 352, 13],
              [250, 380, 11],
            ],
            [
              [296, 316, 24],
              [302, 352, 13],
              [304, 380, 11],
            ],
            [
              [226, 386, 9],
              [250, 380, 10],
              [284, 388, 9],
            ],
            [
              [284, 386, 9],
              [304, 380, 10],
              [340, 388, 9],
            ],
          ],
          OCHRE,
        ) +
        limbs(
          [
            [
              [336, 94, 20],
              [326, 62, 15],
            ],
            [
              [352, 88, 22],
              [350, 46, 16],
            ],
            [
              [368, 90, 20],
              [376, 54, 14],
            ],
          ],
          BLOOD,
        ) +
        bulk(body, RED_OCHRE, { light: RUST, shade: SOOT }) +
        bulk(
          [
            [
              [362, 112, 50],
              [352, 156, 66],
              [334, 206, 88],
            ],
          ],
          OCHRE,
          { light: STRAW, shade: HIDE },
        ) +
        bulk(wing, COAL, { light: HIDE }) +
        limb(
          [
            [384, 108, 18],
            [418, 118, 5],
          ],
          STRAW,
        ) +
        limb(
          [
            [386, 134, 17],
            [386, 160, 22],
          ],
          BLOOD,
        ) +
        chicken(498, 188, 0.98, -1, CREAM, CHALK) +
        chicken(444, 338, 0.6, 1, BRIGHT, STRAW) +
        limbs(
          [
            [
              [494, 372, 24],
              [540, 380, 28],
              [584, 372, 24],
            ],
          ],
          BRIGHT,
        ) +
        [
          [518, 356],
          [542, 352],
          [564, 358],
        ]
          .map(([x, y]) =>
            shaded(oval(x, y, 15, 18, CHALK), spray(x + 5, y + 12, 16, 12, CLAY, 0.7)),
          )
          .join(""),
    ) +
    fineLines(
      oval(374, 104, 7, 6, CREAM) +
        dots([[376, 104]], 4, COAL) +
        dots([[534, 152]], 0.1, COAL) +
        hairs(
          [
            [
              [362, 112, 50],
              [352, 156, 66],
              [334, 206, 88],
            ],
          ],
          4,
          34,
          [-4, 16],
          [HIDE, CREAM],
        ) +
        stroke("M214 268Q258 284 304 262M206 256Q250 268 306 246", 4, CREAM) +
        dots([[458, 154]], 3.4, COAL) +
        dots([[468, 318]], 2.6, COAL) +
        strokes(
          [
            [480, 366, 22, 10],
            [500, 380, 26, -6],
            [540, 386, 26, -8],
            [566, 376, 20, 6],
          ],
          3.6,
          HIDE,
        ) +
        stroke("M60 90Q100 86 136 122M92 40Q132 50 160 84", 4, STRAW),
    )
  );
};

const lyingSow = () => {
  const sow = [
    [
      [190, 196, 120],
      [280, 186, 176],
      [392, 188, 180],
      [470, 206, 140],
    ],
    [
      [180, 204, 116],
      [132, 230, 82],
      [88, 250, 50],
    ],
  ];
  const legs = [
    [
      [462, 262, 60],
      [530, 290, 34],
      [574, 302, 18],
    ],
    [
      [210, 256, 50],
      [178, 314, 28],
      [150, 332, 16],
    ],
  ];
  const coat = { light: CREAM, shade: HIDE };
  const piglets = [
    [232, OCHRE, STRAW],
    [280, BLOOD, RUST],
    [328, CREAM, CHALK],
    [378, CLAY, STRAW],
    [428, RED_OCHRE, RUST],
    [476, CREAM, CHALK],
  ];
  return (
    spray(300, 200, 320, 190, "#c2662f", 0.6) +
    hand(46, 48, 0.56, -10, OCHRE) +
    farHerd(
      [
        ["bison", 138, 60, 0.46],
        ["stag", 520, 58, 0.28, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        "M-10 270C120 250 460 250 610 266V420H-10Z",
        SOOT,
        spray(300, 390, 320, 60, EARTH, 0.9),
      ) +
        bulk(
          [
            [
              [530, 184, 12],
              [566, 150, 10],
              [552, 128, 8],
              [536, 146, 7],
            ],
          ],
          CLAY,
          coat,
        ) +
        bulk(legs, CLAY, coat) +
        bulk(sow, BONE, coat) +
        within(
          limbs(sow, COAL),
          oval(286, 126, 52, 38, COAL) +
            oval(438, 160, 62, 44, COAL) +
            oval(150, 180, 30, 24, COAL),
        ) +
        bulk(
          [
            [
              [178, 160, 48],
              [142, 172, 36],
              [120, 200, 12],
            ],
          ],
          CLAY,
          { light: STRAW, shade: HIDE },
        ) +
        shaded(oval(66, 256, 19, 25, CLAY), spray(60, 248, 16, 20, STRAW, 0.8)) +
        piglets
          .map(
            ([x, colour, light], k) =>
              limbs(
                [
                  [
                    [x - 14, 336, 13],
                    [x - 19, 364, 9],
                  ],
                  [
                    [x + 14, 336, 13],
                    [x + 19, 364, 9],
                  ],
                ],
                colour,
              ) +
              bulk(
                [
                  [
                    [x - (k - 2.5) * 4, 256, 24],
                    [x, 284, 34],
                    [x, 328, 44],
                  ],
                ],
                colour,
                { light, shade: SOOT },
              ),
          )
          .join("") +
        patch("M20 356H120L106 396H34Z", HIDE, spray(50, 366, 40, 20, CLAY, 0.9)),
    ) +
    fineLines(
      hairs(sow, 5, 70, [14, -5], [HIDE, CLAY]) +
        stroke("M112 222Q124 232 138 224", 5, COAL) +
        dots(
          [
            [62, 250],
            [68, 262],
          ],
          4,
          COAL,
        ) +
        stroke("M78 278Q96 284 112 274", 4, HIDE) +
        piglets
          .map(([x, colour]) =>
            stroke(
              `M${x} 340q12 2 8 14t-12-2`,
              4,
              colour === CREAM || colour === OCHRE ? HIDE : CREAM,
            ),
          )
          .join("") +
        stroke("M30 356H112", 7, OCHRE) +
        strokes(
          [
            [520, 340, 34, 2],
            [540, 360, 40, -2],
            [150, 380, 40, 2],
            [260, 392, 60, 0],
            [430, 390, 50, 2],
          ],
          4,
          HIDE,
        ),
    )
  );
};

const wildFacingTame = () => {
  const wild = [
    [
      [60, 206, 84],
      [120, 176, 104],
      [186, 150, 122],
    ],
    [
      [180, 146, 104],
      [232, 178, 70],
      [262, 214, 40],
    ],
    [
      [50, 220, 56],
      [54, 284, 26],
      [48, 350, 18],
    ],
    [
      [186, 200, 56],
      [196, 276, 25],
      [190, 350, 18],
    ],
  ];
  const tame = [
    [
      [546, 214, 110],
      [470, 212, 120],
      [406, 204, 108],
    ],
    [
      [410, 196, 82],
      [366, 184, 58],
      [336, 204, 36],
    ],
    [
      [560, 244, 56],
      [562, 300, 30],
      [562, 350, 24],
    ],
    [
      [412, 244, 52],
      [408, 300, 28],
      [410, 350, 24],
    ],
  ];
  const wildHorns = [
    [
      [214, 134, 22],
      [262, 112, 18],
      [282, 58, 6],
    ],
    [
      [196, 118, 22],
      [226, 76, 18],
      [220, 24, 6],
    ],
  ];
  return (
    spray(300, 200, 330, 200, "#f8e4a8", 0.5) +
    hand(560, 44, 0.54, 8, BLOOD) +
    farHerd([
      ["stag", 60, 60, 0.26],
      ["bison", 400, 52, 0.44],
    ]) +
    pigment(
      patch(
        "M-10 346C150 334 440 336 610 348V420H-10Z",
        HIDE,
        spray(300, 350, 300, 18, CLAY, 0.9),
      ) +
        limbs(
          [
            [
              [100, 210, 50],
              [108, 284, 24],
              [100, 346, 17],
            ],
            [
              [156, 200, 48],
              [148, 284, 24],
              [146, 346, 17],
            ],
          ],
          EARTH,
        ) +
        limb(
          [
            [24, 186, 13],
            [10, 250, 9],
            [16, 300, 16],
          ],
          EARTH,
        ) +
        limbs(wildHorns, CREAM) +
        bulk(wild, COAL, { light: HIDE }) +
        limbs(
          [
            [
              [520, 240, 48],
              [520, 300, 28],
              [522, 346, 22],
            ],
            [
              [446, 240, 46],
              [448, 300, 26],
              [448, 346, 22],
            ],
          ],
          CLAY,
        ) +
        limb(
          [
            [594, 196, 11],
            [604, 260, 8],
            [600, 300, 14],
          ],
          CLAY,
        ) +
        limbs(
          [
            [
              [384, 158, 13],
              [392, 134, 6],
            ],
            [
              [366, 160, 13],
              [360, 134, 6],
            ],
          ],
          HIDE,
        ) +
        bulk(tame, CREAM, { light: CHALK, shade: CLAY }) +
        within(
          limbs(tame, COAL),
          oval(488, 180, 52, 36, RED_OCHRE) +
            oval(570, 230, 34, 40, RED_OCHRE) +
            oval(388, 164, 24, 24, RED_OCHRE),
        ) +
        limb(
          [
            [384, 146, 14],
            [400, 200, 15],
            [396, 240, 14],
          ],
          BLOOD,
        ) +
        limb(
          [
            [398, 238, 9],
            [430, 282, 9],
            [500, 292, 9],
            [610, 250, 9],
          ],
          BLOOD,
        ) +
        grazer(300, 332, 0.72, 1, RUST, { light: STRAW, far: HIDE, horns: RUST, spot: CREAM }),
    ) +
    fineLines(
      hairs(wild, 6, 90, [-8, 12], [HIDE, CLAY]) +
        hairs(tame, 3, 26, [6, 10], [CLAY, HIDE]) +
        oval(236, 178, 8, 6, STRAW) +
        dots([[238, 179]], 4, COAL) +
        dots([[268, 214]], 4, CLAY) +
        oval(360, 182, 8, 6, BONE) +
        dots([[358, 183]], 5, COAL) +
        dots([[332, 206]], 4, HIDE) +
        stroke("M288 226 304 232M290 212 308 212", 5, CREAM) +
        grass(6, 380, SOOT),
    )
  );
};

export const TECHS = {
  Poultry: { seed: 274, draw: strutter },
  Pig: { seed: 275, draw: lyingSow },
  "Animal Breeding": { seed: 276, draw: wildFacingTame },
};
