import { ground } from "../background.mjs";
import { mesh } from "../crafts.mjs";
import { stone } from "../fire_and_stones.mjs";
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
import { bulk, farHerd, hairs, patch } from "../patches.mjs";
import { limb, limbs, within } from "../shapes.mjs";
import { fish } from "../small_parts.mjs";

const netOverShoal = () => {
  const net =
    "M300 22C380 74 480 170 552 292 500 318 470 340 430 352 390 364 350 372 300 374 250 372 210 364 170 352 130 340 100 318 48 292 120 170 220 74 300 22Z";
  const weights = [
    [48, 292],
    [106, 326],
    [170, 352],
    [234, 370],
    [300, 376],
    [366, 370],
    [430, 352],
    [494, 326],
    [552, 292],
  ];
  return (
    spray(300, 220, 330, 200, "#e8b888", 0.5) +
    hand(46, 60, 0.6, -10, BLOOD) +
    hand(554, 60, 0.6, 10, BLOOD) +
    farHerd([
      ["stag", 130, 90, 0.26],
      ["bison", 480, 96, 0.44, -1],
    ]) +
    pigment(
      patch(net, SOOT, spray(300, 70, 120, 90, EARTH, 0.9) + spray(300, 360, 260, 70, COAL, 0.9)) +
        fish(300, 164, 1.35, 6, OCHRE, SOOT) +
        fish(206, 244, 1.5, -8, RUST, CREAM) +
        fish(390, 248, 1.5, 10, CHALK, BLOOD, -1) +
        fish(292, 316, 1.6, -4, STRAW, SOOT) +
        limb(
          [
            [300, 30, 18],
            [292, 8, 14],
            [310, -14, 13],
          ],
          COAL,
        ) +
        weights.map(([x, y]) => stone(x, y, 19, 17, "#5c4a3e", BONE)).join("") +
        fish(40, 382, 0.7, 6, SOOT, CREAM) +
        fish(556, 382, 0.7, -6, SOOT, CREAM, -1),
    ) +
    fineLines(
      within(
        fill(net, COAL),
        stroke(
          Array.from(
            { length: 24 },
            (unused, k) =>
              `M${k * 52 - 420} 420Q${k * 52 - 170} 230 ${k * 52 - 60} 0M${1020 - k * 52} 420Q${770 - k * 52} 230 ${660 - k * 52} 0`,
          ).join(""),
          5.5,
          CREAM,
        ),
      ) +
        weights.map(([x, y]) => stroke(`M${x} ${y - 16}V${y + 16}`, 5, COAL)).join("") +
        strokes(
          [
            [26, 190, 0, 44],
            [52, 172, 0, 36],
            [574, 190, 0, 44],
            [548, 172, 0, 36],
          ],
          7,
          BLOOD,
        ),
    )
  );
};

const netForHares = () => {
  const wall = `<path d="M-10-10H610V420H-10Z"/>`;
  const far = [
    [
      [336, 262, 44],
      [390, 330, 30],
      [460, 350, 20],
    ],
    [
      [190, 290, 80],
      [250, 346, 42],
      [340, 372, 26],
    ],
    [
      [416, 150, 38],
      [424, 84, 38],
      [410, 18, 12],
    ],
  ];
  const near = [
    [
      [176, 256, 140],
      [270, 230, 136],
      [350, 210, 104],
    ],
    [
      [360, 204, 92],
      [412, 178, 82],
      [450, 188, 52],
    ],
    [
      [392, 152, 40],
      [352, 92, 42],
      [296, 40, 14],
    ],
    [
      [160, 290, 80],
      [130, 356, 40],
      [58, 376, 24],
    ],
    [
      [356, 250, 46],
      [430, 296, 30],
      [494, 282, 20],
    ],
  ];
  return (
    spray(300, 210, 280, 190, "#d8b088", 0.7) +
    pigment(
      mesh(wall, 124, 8, HIDE) +
        limbs(far, SOOT) +
        bulk(near, HIDE, { light: CLAY, shade: SOOT }) +
        limb(
          [
            [384, 138, 13],
            [350, 92, 17],
            [316, 58, 6],
          ],
          CLAY,
        ) +
        shaded(oval(104, 214, 31, 29, CHALK), spray(114, 232, 24, 18, CLAY, 0.7)),
    ) +
    fineLines(
      hairs(near, 5, 70, [14, 6], [COAL, OCHRE]) +
        oval(420, 166, 12, 12, CREAM) +
        dots([[423, 166]], 8, COAL) +
        oval(472, 184, 8, 7, COAL) +
        stroke("M466 198Q452 208 442 204", 5, COAL) +
        within(limbs([...far, ...near], COAL), mesh(wall, 124, 9, CHALK)) +
        dots(
          Array.from({ length: 24 }, (unused, k) => [
            (k % 6) * 124 - 14 + (Math.floor(k / 6) % 2) * 62,
            Math.floor(k / 6) * 126 + 14,
          ]),
          9,
          RED_OCHRE,
        ),
    )
  );
};

const deadfallTrap = () => {
  const slab =
    "M30 362 14 312 66 272 150 222 214 166 330 88 420 20 500 18 572 62 578 114 536 148 440 182 330 248 240 292 150 340 92 370Z";
  const marten = [
    [
      [588, 316, 50],
      [534, 308, 56],
      [452, 316, 50],
    ],
    [
      [452, 312, 42],
      [408, 288, 33],
      [386, 280, 31],
    ],
    [
      [390, 280, 32],
      [364, 290, 18],
      [350, 296, 11],
    ],
    [
      [590, 312, 30],
      [612, 274, 38],
      [600, 226, 18],
    ],
    [
      [448, 330, 22],
      [428, 376, 13],
    ],
    [
      [472, 330, 22],
      [468, 380, 13],
    ],
    [
      [544, 330, 24],
      [532, 380, 13],
    ],
    [
      [576, 330, 24],
      [584, 380, 13],
    ],
    [
      [394, 266, 15],
      [402, 250, 9],
    ],
  ];
  return (
    spray(290, 260, 300, 170, "#c2662f", 0.6) +
    hand(52, 60, 0.6, -10, STRAW) +
    farHerd(
      [
        ["stag", 130, 90, 0.26],
        ["stag", 196, 74, 0.2],
      ],
      CLAY,
      0.5,
    ) +
    pigment(
      ground(388, SOOT) +
        patch(
          slab,
          "#4a3a32",
          spray(280, 130, 270, 80, BONE, 0.85) +
            spray(500, 40, 90, 50, CHALK, 0.7) +
            spray(330, 270, 280, 50, COAL, 0.95),
        ) +
        limb(
          [
            [470, 172, 20],
            [480, 280, 19],
            [488, 384, 21],
          ],
          CREAM,
        ) +
        limb(
          [
            [480, 288, 12],
            [390, 236, 11],
            [292, 318, 11],
          ],
          CREAM,
        ) +
        bulk(
          [
            [
              [256, 332, 26],
              [282, 324, 34],
              [306, 330, 24],
            ],
          ],
          CREAM,
          { light: CHALK, shade: RUST },
        ) +
        bulk(marten, OCHRE, { light: STRAW, shade: HIDE }) +
        limb(
          [
            [446, 322, 22],
            [416, 300, 18],
            [392, 294, 11],
          ],
          CHALK,
        ),
    ) +
    fineLines(
      hairs(marten.slice(0, 1), 3, 26, [11, 4], [HIDE, CREAM]) +
        dots(
          [
            [382, 276],
            [350, 294],
          ],
          5,
          COAL,
        ) +
        stroke(
          "M150 226 176 262 160 300M330 92 352 134 330 170 350 206M420 26 440 64 500 90M440 64 424 114 446 154M214 170 246 206",
          5,
          COAL,
        ) +
        strokes(
          [
            [206, 230, 34, -22],
            [262, 190, 30, -22],
            [500, 52, 30, 16],
            [372, 124, 24, -18],
          ],
          5,
          BONE,
        ) +
        [
          [40, 394],
          [96, 398],
          [150, 392],
          [206, 398],
        ]
          .map(([x, y]) =>
            dots(
              [
                [x, y],
                [x + 8, y - 9],
                [x + 15, y - 2],
              ],
              4.6,
              CREAM,
            ),
          )
          .join(""),
    )
  );
};

export const TECHS = {
  "Fishing Net": { seed: 190, draw: netOverShoal },
  Net: { seed: 191, draw: netForHares },
  Trapping: { seed: 192, draw: deadfallTrap },
};
