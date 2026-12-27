import { ground } from "../background.mjs";
import { goat } from "../beasts.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
  BONE,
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
import { bulk, farHerd, fist, grass, hairs, mirrored, patch } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const handsAtTheUdder = () => {
  const left = fist({
    at: [232, 200],
    size: 0.84,
    turn: -20,
    skin: BLOOD,
    light: RUST,
    elbow: [-240, 20],
  });
  const right = fist({
    at: [368, 200],
    size: 0.84,
    turn: 20,
    flip: -1,
    skin: BLOOD,
    light: RUST,
    elbow: [-240, 20],
  });
  const belly = [
    [
      [-20, 10, 120],
      [150, 20, 130],
      [300, 26, 140],
      [450, 20, 130],
      [620, 10, 120],
    ],
  ];
  const legs = [
    [
      [58, 60, 100],
      [44, 210, 58],
      [50, 420, 50],
    ],
    [
      [542, 60, 100],
      [556, 210, 58],
      [550, 420, 50],
    ],
  ];
  return (
    spray(300, 300, 280, 180, "#f8e4a8", 0.5) +
    pigment(
      patch("M70 70H530L520 330C440 350 160 350 80 330Z", SOOT, spray(300, 300, 220, 80, HIDE, 1)) +
        patch("M-10 372C140 358 450 360 610 374V420H-10Z", EARTH) +
        limb(
          [
            [482, 330, 20],
            [474, 392, 9],
          ],
          CLAY,
        ) +
        bulk(legs, CREAM, { light: CHALK, shade: CLAY }) +
        bulk(belly, CREAM, { light: CHALK, shade: CLAY }) +
        within(limbs(belly, COAL), oval(120, 20, 80, 46, COAL) + oval(470, 0, 90, 50, COAL)) +
        within(limbs(legs, COAL), oval(566, 170, 34, 60, COAL)) +
        limbs(
          [
            [
              [250, 140, 30],
              [246, 206, 24],
              [244, 252, 15],
            ],
            [
              [350, 140, 30],
              [354, 206, 24],
              [356, 252, 15],
            ],
          ],
          RUST,
        ) +
        patch(
          "M214 76C210 130 228 168 256 168 276 170 286 158 300 158S324 170 344 168C372 168 390 130 386 76Z",
          CLAY,
          spray(280, 100, 70, 40, STRAW, 0.9) + spray(300, 168, 80, 26, RED_OCHRE, 0.7),
        ) +
        limbs(
          [
            [
              [245, 256, 7],
              [262, 326, 8],
            ],
            [
              [355, 256, 7],
              [338, 326, 8],
            ],
          ],
          CHALK,
        ) +
        left.paint +
        right.paint +
        patch(
          "M186 318H414C408 366 372 398 300 398S192 366 186 318Z",
          RED_OCHRE,
          spray(240, 330, 60, 40, RUST, 0.9) + spray(360, 390, 90, 40, SOOT, 0.8),
        ) +
        shaded(oval(300, 320, 112, 17, CHALK), spray(300, 332, 90, 10, BONE, 0.9)) +
        bulk(
          [
            [
              [566, 372, 44],
              [520, 366, 48],
              [486, 352, 36],
            ],
            [
              [484, 348, 36],
              [452, 336, 22],
            ],
          ],
          RUST,
          { light: STRAW, shade: SOOT },
        ) +
        limb(
          [
            [488, 336, 11],
            [510, 322, 7],
          ],
          RUST,
        ),
    ) +
    fineLines(
      left.lines +
        right.lines +
        dots(
          [
            [224, 366],
            [250, 376],
            [276, 382],
            [302, 384],
            [328, 382],
            [354, 376],
            [380, 364],
          ],
          7,
          CREAM,
        ) +
        dots(
          [
            [270, 296],
            [286, 286],
            [318, 288],
            [334, 300],
            [226, 300],
            [376, 300],
          ],
          4.4,
          CHALK,
        ) +
        oval(470, 346, 5, 4, CREAM) +
        dots([[469, 346]], 2.6, COAL) +
        stroke("M446 342 428 334", 7, RED_OCHRE) +
        grass(6, 386, OCHRE),
    )
  );
};

const longHornedCow = () => {
  const horns = [
    ...mirrored([
      [250, 84, 46],
      [170, 98, 42],
      [84, 80, 34],
      [40, 26, 20],
      [48, -14, 6],
    ]),
  ];
  const body = [
    [
      [300, 300, 330],
      [300, 430, 380],
    ],
  ];
  const head = [
    [
      [300, 96, 150],
      [300, 170, 150],
      [300, 250, 110],
      [300, 318, 104],
    ],
  ];
  const egret = (x, y, look) =>
    placed(
      x,
      y,
      1,
      0,
      limbs(
        [
          [
            [-4, 34, 5],
            [-4, 66, 5],
          ],
          [
            [8, 34, 5],
            [8, 66, 5],
          ],
        ],
        SOOT,
      ) +
        bulk(
          [
            [
              [-38, 26, 10],
              [-4, 14, 38],
              [16, 6, 26],
            ],
            [
              [16, 8, 18],
              [30, -16, 12],
              [18, -36, 12],
              [28, -48, 15],
            ],
          ],
          CREAM,
          { light: CHALK, shade: CLAY },
        ) +
        limb(
          [
            [34, -48, 7],
            [56, -44, 3],
          ],
          OCHRE,
        ),
      look,
    );
  return (
    spray(300, 180, 320, 200, "#c2662f", 0.65) +
    farHerd(
      [
        ["stag", 130, 170, 0.26],
        ["stag", 480, 170, 0.26, -1],
      ],
      CLAY,
      0.5,
    ) +
    pigment(
      bulk(body, HIDE, { light: CLAY, shade: SOOT }) +
        limbs(horns, CREAM) +
        limbs(
          mirrored([
            [46, 30, 20],
            [50, -14, 6],
          ]),
          SOOT,
        ) +
        bulk(
          mirrored([
            [232, 122, 44],
            [176, 146, 50],
            [128, 166, 18],
          ]),
          COAL,
          { light: HIDE },
        ) +
        bulk(head, CREAM, { light: CHALK, shade: CLAY }) +
        within(limbs(head, COAL), oval(228, 160, 48, 74, COAL) + oval(372, 160, 48, 74, COAL)) +
        shaded(
          oval(300, 326, 62, 38, HIDE),
          spray(280, 306, 50, 22, CLAY, 0.9) + spray(300, 356, 60, 16, SOOT, 0.9),
        ) +
        limb(
          [
            [212, 372, 24],
            [300, 396, 26],
            [388, 372, 24],
          ],
          RED_OCHRE,
        ) +
        shaded(oval(300, 398, 20, 18, OCHRE), spray(294, 390, 16, 12, STRAW, 1)) +
        egret(66, 318, 1) +
        egret(534, 318, -1),
    ) +
    fineLines(
      hairs(
        [
          [
            [300, 60, 60],
            [300, 110, 70],
          ],
        ],
        4,
        46,
        [2, 18],
        [CLAY, HIDE],
      ) +
        [240, 360].map((x) => oval(x, 176, 13, 10, STRAW) + dots([[x, 177]], 7, COAL)).join("") +
        [276, 324].map((x) => oval(x, 322, 9, 12, COAL)).join("") +
        stroke("M270 350Q300 358 330 350", 5, COAL) +
        strokes(
          [
            [150, 84, -2, 30],
            [134, 82, -2, 30],
            [450, 84, 2, 30],
            [466, 82, 2, 30],
          ],
          7,
          RED_OCHRE,
        ) +
        dots(
          [
            [78, 268],
            [522, 268],
          ],
          2.6,
          COAL,
        ),
    )
  );
};

const goatAtTheBush = () => {
  const goat = [
    [
      [182, 268, 96],
      [236, 214, 96],
      [292, 160, 88],
    ],
    [
      [294, 156, 72],
      [336, 110, 48],
      [350, 92, 44],
    ],
    [
      [346, 88, 44],
      [384, 92, 32],
      [414, 104, 19],
    ],
    [
      [186, 288, 76],
      [230, 320, 34],
      [208, 360, 19],
      [216, 394, 15],
    ],
    [
      [304, 180, 44],
      [364, 206, 24],
      [400, 180, 16],
      [418, 184, 13],
    ],
  ];
  const clumps = [
    [470, 90, 66, 52],
    [548, 60, 70, 56],
    [444, 162, 54, 42],
    [540, 152, 74, 56],
    [486, 214, 56, 38],
    [574, 220, 50, 40],
  ];
  return (
    spray(280, 210, 280, 200, "#d8b088", 0.55) +
    hand(46, 50, 0.56, -10, BLOOD) +
    farHerd([
      ["stag", 122, 76, 0.28],
      ["bison", 60, 180, 0.44],
    ]) +
    pigment(
      limbs(
        [
          [
            [520, 420, 28],
            [516, 320, 24],
            [520, 220, 20],
          ],
          [
            [516, 320, 16],
            [470, 260, 13],
            [462, 190, 9],
          ],
          [
            [518, 300, 15],
            [560, 250, 12],
            [570, 180, 9],
          ],
        ],
        HIDE,
      ) +
        clumps
          .map(([x, y, rx, ry], k) =>
            shaded(
              oval(x, y, rx, ry, k % 2 === 0 ? SOOT : EARTH),
              spray(x - 14, y - 18, rx, ry * 0.8, k % 2 === 0 ? HIDE : CLAY, 0.8),
            ),
          )
          .join("") +
        limbs(
          [
            [
              [170, 286, 60],
              [186, 334, 30],
              [150, 364, 18],
              [156, 394, 14],
            ],
            [
              [288, 176, 40],
              [340, 176, 22],
              [372, 150, 14],
            ],
          ],
          SOOT,
        ) +
        limb(
          [
            [146, 250, 26],
            [118, 226, 18],
            [112, 202, 6],
          ],
          COAL,
        ) +
        bulk(goat, COAL, { light: HIDE }) +
        limb(
          [
            [368, 114, 15],
            [366, 146, 5],
          ],
          SOOT,
        ) +
        limb(
          [
            [330, 92, 15],
            [306, 100, 9],
          ],
          HIDE,
        ) +
        limb(
          [
            [350, 72, 20],
            [326, 30, 19],
            [276, 18, 16],
            [236, 46, 12],
            [234, 76, 5],
          ],
          OCHRE,
        ) +
        ground(400, EARTH) +
        placed(
          72,
          344,
          1,
          0,
          limbs(
            [
              [
                [-22, 8, 13],
                [-24, 48, 8],
              ],
              [
                [20, 8, 13],
                [22, 48, 8],
              ],
            ],
            CLAY,
          ) +
            bulk(
              [
                [
                  [-26, 0, 32],
                  [24, -4, 34],
                ],
                [
                  [24, -8, 26],
                  [44, -34, 20],
                ],
                [
                  [42, -36, 21],
                  [66, -28, 11],
                ],
              ],
              RUST,
              { light: STRAW, shade: HIDE },
            ) +
            limb(
              [
                [38, -44, 8],
                [30, -60, 4],
              ],
              HIDE,
            ),
        ),
    ) +
    fineLines(
      hairs(goat.slice(0, 2), 5, 70, [-8, 12], [CLAY, HIDE]) +
        oval(362, 88, 8, 6, STRAW) +
        dots([[364, 88]], 4, COAL) +
        strokes(
          [
            [334, 26, -6, 20],
            [310, 12, -4, 20],
            [282, 8, 2, 20],
            [256, 22, 10, 16],
          ],
          5,
          HIDE,
        ) +
        strokes(
          [
            [450, 70, 14, -8],
            [490, 60, 14, 8],
            [530, 40, 14, -8],
            [566, 60, 14, 6],
            [430, 150, 14, -6],
            [462, 170, 14, 6],
            [520, 140, 14, -8],
            [560, 150, 14, 8],
            [480, 212, 14, -6],
            [570, 216, 14, 6],
          ],
          6,
          OCHRE,
        ) +
        dots(
          [
            [472, 100],
            [548, 84],
            [512, 72],
            [448, 180],
            [540, 176],
            [580, 130],
            [500, 220],
            [576, 238],
          ],
          8,
          RED_OCHRE,
        ) +
        dots([[122, 312]], 2.4, COAL) +
        stroke("M412 108Q424 104 434 112", 5, OCHRE) +
        dots(
          [
            [420, 128],
            [430, 140],
          ],
          4,
          SOOT,
        ),
    )
  );
};

export const TECHS = {
  "Animal Milk": { seed: 280, draw: handsAtTheUdder },
  Cattle: { seed: 281, draw: longHornedCow },
  Goat: { seed: 282, draw: goatAtTheBush },
};
