import { ground } from "../background.mjs";
import { face } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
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
import { bulk, farHerd, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";
import { rimmed, rimmedLimbs } from "../small_parts.mjs";

const pelt = (
  x,
  y,
  size,
  { coat, rim, fat = 1, tail, tip = coat, ear: earSize = 14 },
  more = "",
) => {
  const parts = [
    [
      [0, 50, 72 * fat],
      [0, 120, 90 * fat],
      [0, 190, 84 * fat],
      [0, 220, 60 * fat],
    ],
    [
      [-20, 70, 34 * fat],
      [-62, 62, 26 * fat],
      [-88, 82, 22 * fat],
    ],
    [
      [20, 70, 34 * fat],
      [62, 62, 26 * fat],
      [88, 82, 22 * fat],
    ],
    [
      [-20, 200, 38 * fat],
      [-58, 236, 28 * fat],
      [-72, 272, 22 * fat],
    ],
    [
      [20, 200, 38 * fat],
      [58, 236, 28 * fat],
      [72, 272, 22 * fat],
    ],
    [
      [0, 34, 50],
      [0, 8, 52],
    ],
    [
      [-20, -8, earSize],
      [-27, -28, earSize * 0.6],
    ],
    [
      [20, -8, earSize],
      [27, -28, earSize * 0.6],
    ],
  ];
  return placed(
    x,
    y,
    size,
    0,
    rimmed(tail, coat, rim, 9) +
      rimmed(tail.slice(-2), tip, rim, 9) +
      rimmedLimbs(parts, coat, rim, 9) +
      within(limbs(parts, COAL), more),
  );
};

const peltsInALine = () => {
  const skin = (x, size, colour, light, more) => {
    const list = [
      [
        [0, 78, 60],
        [0, 150, 84],
        [0, 226, 78],
      ],
      [
        [0, 92, 50],
        [0, 52, 52],
        [0, 30, 40],
      ],
      ...[-1, 1].flatMap((side) => [
        [
          [side * 20, 96, 40],
          [side * 56, 116, 26],
          [side * 74, 140, 18],
        ],
        [
          [side * 22, 226, 44],
          [side * 48, 272, 27],
          [side * 54, 306, 18],
        ],
        [
          [side * 14, 26, 20],
          [side * 23, 4, 8],
        ],
      ]),
    ];
    return placed(
      x,
      40,
      size,
      0,
      bulk(list, colour, { light, shade: SOOT }) + within(limbs(list, COAL), more),
    );
  };
  const face = (colour) =>
    strokes(
      [
        [-14, 46, 9, 3],
        [14, 46, -9, 3],
      ],
      4,
      colour,
    ) + oval(0, 62, 7, 5, colour);
  const spots = [
    [-24, 120],
    [22, 112],
    [30, 160],
    [-30, 170],
    [-18, 214],
    [26, 208],
    [-48, 116],
    [50, 120],
    [-36, 254],
    [38, 256],
    [-12, 90],
  ];
  return (
    spray(300, 200, 330, 220, "#c2662f", 0.85) +
    hand(40, 372, 0.5, -10, OCHRE) +
    hand(562, 372, 0.5, 10, OCHRE) +
    pigment(
      limb(
        [
          [-10, 38, 20],
          [300, 32, 22],
          [610, 40, 20],
        ],
        EARTH,
      ) +
        limb(
          [
            [106, 268, 24],
            [104, 320, 20],
          ],
          COAL,
        ) +
        limb(
          [
            [494, 270, 40],
            [500, 330, 44],
            [494, 384, 14],
          ],
          RUST,
        ) +
        limb(
          [
            [498, 360, 28],
            [494, 388, 12],
          ],
          CREAM,
        ) +
        skin(
          106,
          0.96,
          OCHRE,
          STRAW,
          bulk(
            [
              [
                [0, 110, 14],
                [0, 170, 28],
                [0, 230, 12],
              ],
            ],
            CREAM,
            { light: CHALK, shade: BONE },
          ) + spots.map(([x, y]) => oval(x, y, 8, 7, SOOT)).join(""),
        ) +
        skin(
          300,
          1.18,
          SOOT,
          HIDE,
          bulk(
            [
              [
                [0, 116, 20],
                [0, 176, 44],
                [0, 236, 16],
              ],
            ],
            CLAY,
            { light: OCHRE, shade: HIDE },
          ),
        ) +
        skin(
          494,
          0.96,
          RUST,
          OCHRE,
          bulk(
            [
              [
                [0, 72, 24],
                [0, 120, 22],
                [0, 180, 30],
                [0, 236, 12],
              ],
            ],
            CREAM,
            { light: CHALK, shade: BONE },
          ) +
            [-1, 1]
              .map(
                (side) => oval(side * 74, 140, 17, 17, COAL) + oval(side * 54, 306, 16, 20, COAL),
              )
              .join(""),
        ) +
        [106, 300, 494]
          .map((x) =>
            limb(
              [
                [x, 20, 13],
                [x, 56, 9],
              ],
              CREAM,
            ),
          )
          .join(""),
    ) +
    fineLines(
      placed(106, 40, 0.96, 0, face(COAL)) +
        placed(300, 40, 1.18, 0, face(OCHRE)) +
        placed(494, 40, 0.96, 0, face(COAL)) +
        strokes(
          [
            [196, 60, 0, 40],
            [204, 60, 6, 34],
            [396, 60, 0, 40],
            [404, 60, 6, 34],
          ],
          5,
          BLOOD,
        ) +
        dots(
          [
            [200, 110],
            [402, 110],
          ],
          7,
          CREAM,
        ),
    )
  );
};

const crackedBones = () => {
  const watcher = inPose("sitting", {
    at: [64, 152],
    size: 0.66,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "long",
    arms: [
      [
        [36, -30],
        [46, -84],
      ],
      [
        [30, -24],
        [40, -70],
      ],
    ],
  });
  const stones = around(12, 372, 116, 176, 70);
  const cap =
    "M62 338C50 250 104 194 176 196 246 196 288 250 274 334 262 350 236 340 226 352 208 344 190 356 172 346 152 358 134 344 116 352 100 342 76 352 62 338Z";
  return (
    spray(380, 130, 260, 130, "#e0a878", 0.55) +
    hand(562, 46, 0.52, 8, BLOOD) +
    pigment(
      shaded(oval(372, 116, 166, 62, COAL), spray(372, 126, 120, 34, BLOOD, 0.9)) +
        limbs(
          [
            [
              [280, 126, 18],
              [370, 108, 20],
              [460, 94, 16],
            ],
            [
              [300, 92, 17],
              [380, 122, 19],
              [450, 142, 15],
            ],
          ],
          EARTH,
        ) +
        stones
          .map(([x, y], k) =>
            stone(
              x,
              y,
              29 + (k % 3) * 3,
              22 + (k % 2) * 4,
              k % 2 === 0 ? "#5d5248" : "#6d6157",
              "#b0a290",
            ),
          )
          .join("") +
        watcher.paint +
        softly(
          [
            [
              [60, 350, 40],
              [280, 346, 40],
            ],
          ],
          EARTH,
          10,
        ) +
        patch(cap, CREAM, spray(140, 220, 90, 60, CHALK, 1) + spray(200, 352, 140, 44, CLAY, 0.9)) +
        shaded(oval(122, 304, 32, 30, COAL), spray(122, 320, 20, 14, HIDE, 0.8)) +
        shaded(oval(218, 304, 30, 30, COAL), spray(218, 320, 20, 14, HIDE, 0.8)) +
        patch("M164 346 172 318 182 346Z", COAL) +
        bulk(
          [
            [
              [318, 352, 36],
              [420, 316, 34],
              [520, 274, 36],
            ],
            [
              [306, 338, 34],
              [308, 340, 34],
            ],
            [
              [322, 374, 34],
              [324, 374, 34],
            ],
            [
              [526, 250, 34],
              [528, 250, 34],
            ],
            [
              [546, 284, 34],
              [546, 286, 34],
            ],
          ],
          CREAM,
          { light: CHALK, shade: CLAY },
        ) +
        ground(400, EARTH),
    ) +
    fineLines(
      watcher.lines +
        dots(
          [
            [320, 116],
            [352, 120],
            [384, 112],
            [410, 124],
            [436, 112],
            [366, 100],
          ],
          6,
          OCHRE,
        ) +
        dots(
          [
            [340, 108],
            [398, 104],
            [424, 130],
          ],
          5,
          RUST,
        ) +
        stroke("M184 198 176 222 198 236 190 256M198 236 220 246", 5, HIDE) +
        strokes(
          [
            [392, 312, 8, 28],
            [410, 306, 8, 28],
            [428, 299, 8, 28],
            [446, 292, 8, 28],
          ],
          6,
          BLOOD,
        ) +
        strokes(
          [
            [340, 390, 18, -3],
            [400, 380, 14, 4],
            [470, 366, 18, -3],
            [520, 372, 14, 4],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const spearHandedOver = () => {
  const elder = inPose("standing", {
    at: [146, 246],
    size: 1.22,
    skin: BLOOD,
    light: RUST,
    pelt: COAL,
    hair: "long",
    hairColour: "#8d8073",
    arms: [
      [
        [56, -92],
        [96, -104],
      ],
      [
        [48, -46],
        [104, -58],
      ],
    ],
  });
  const boy = inPose("standing", {
    at: [408, 302],
    size: 0.8,
    look: -1,
    skin: RUST,
    light: STRAW,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [56, -92],
        [136, -108],
      ],
      [
        [50, -56],
        [138, -62],
      ],
    ],
  });
  const shield =
    "M514 128C560 128 574 176 572 218 570 262 552 296 514 296S458 262 456 218C454 176 468 128 514 128Z";
  return (
    spray(280, 200, 260, 200, "#d8b088", 0.5) +
    hand(44, 44, 0.54, -10, BLOOD) +
    farHerd([["stag", 372, 66, 0.26]]) +
    pigment(
      elder.paint +
        boy.paint +
        limb(
          [
            [284, 402, 14],
            [282, 230, 14],
            [280, 80, 13],
          ],
          EARTH,
        ) +
        patch(
          "M280-2C304 26 308 56 296 88H264C252 56 256 26 280-2Z",
          "#5d5248",
          spray(272, 34, 14, 36, CHALK, 0.8),
        ) +
        limb(
          [
            [266, 94, 15],
            [294, 94, 15],
          ],
          RED_OCHRE,
        ) +
        limbs(
          [
            [
              [290, 98, 9],
              [306, 120, 9],
              [300, 148, 5],
            ],
            [
              [282, 100, 9],
              [292, 130, 9],
              [286, 160, 5],
            ],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [238, 118, 24],
            [292, 118, 24],
          ],
          BLOOD,
        ) +
        limb(
          [
            [250, 174, 22],
            [292, 174, 22],
          ],
          BLOOD,
        ) +
        limb(
          [
            [270, 214, 17],
            [312, 214, 17],
          ],
          RUST,
        ) +
        limb(
          [
            [272, 252, 16],
            [312, 252, 16],
          ],
          RUST,
        ) +
        patch(shield, COAL, spray(490, 160, 50, 60, HIDE, 1)) +
        shaded(oval(514, 212, 26, 34, RED_OCHRE), spray(506, 196, 24, 22, RUST, 1)) +
        limbs(
          [
            [
              [500, 74, 22],
              [456, 66, 18],
              [438, 24, 6],
            ],
            [
              [526, 74, 22],
              [570, 66, 18],
              [588, 24, 6],
            ],
          ],
          HIDE,
        ) +
        limb(
          [
            [494, 76, 26],
            [532, 76, 26],
          ],
          SOOT,
        ) +
        ground(404, EARTH),
    ) +
    fineLines(
      elder.lines +
        boy.lines +
        dots(around(12, 514, 212, 42, 62), 5, CREAM) +
        strokes(
          [
            [166, 118, 12, 8],
            [164, 128, 12, 8],
          ],
          4,
          CREAM,
        ) +
        dots(
          [
            [340, 380],
            [360, 388],
            [380, 380],
            [220, 384],
            [240, 392],
          ],
          4,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  "Animal Skins": { seed: 286, draw: peltsInALine },
  Cannibalism: { seed: 287, draw: crackedBones },
  "Warrior Culture": { seed: 288, draw: spearHandedOver },
};
