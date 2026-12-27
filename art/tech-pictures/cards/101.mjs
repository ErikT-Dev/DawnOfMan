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
import { bandsOn, bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const fullDraw = () => {
  const archer = inPose("standing", {
    at: [150, 254],
    size: 1.24,
    skin: COAL,
    light: HIDE,
    nearArm: HIDE,
    pelt: BLOOD,
    hair: "bun",
    chest: [0, -80],
    head: [14, -144],
    arms: [
      [
        [70, -84],
        [122, -86],
      ],
      [
        [-50, -92],
        [22, -92],
      ],
    ],
  });
  const rings = [
    [102, 122, CREAM],
    [78, 94, BLOOD],
    [53, 65, CREAM],
    [28, 36, BLOOD],
  ];
  const hit = (x, y) =>
    limb(
      [
        [x, y, 8],
        [x - 66, y - 6, 8],
      ],
      SOOT,
    ) +
    limbs(
      [
        [
          [x - 56, y - 6, 12],
          [x - 82, y - 22, 7],
        ],
        [
          [x - 56, y - 6, 12],
          [x - 84, y + 8, 7],
        ],
      ],
      RED_OCHRE,
    );
  return (
    spray(300, 200, 330, 200, "#f8e4a8", 0.55) +
    hand(44, 48, 0.54, -10, BLOOD) +
    farHerd([
      ["stag", 330, 62, 0.28],
      ["stag", 382, 74, 0.2],
    ]) +
    pigment(
      limbs(
        [
          [
            [430, 270, 22],
            [408, 404, 18],
          ],
          [
            [520, 270, 22],
            [544, 404, 18],
          ],
        ],
        EARTH,
      ) +
        rings
          .map(([rx, ry, colour], k) =>
            shaded(
              oval(488, 204, rx, ry, colour),
              k === 0 ? spray(500, 310, 130, 60, CLAY, 0.9) : "",
            ),
          )
          .join("") +
        hit(496, 186) +
        hit(480, 224) +
        hit(514, 246) +
        limb(
          [
            [96, 104, 40],
            [70, 210, 34],
          ],
          HIDE,
        ) +
        limbs(
          [
            [
              [92, 88, 8],
              [100, 44, 8],
            ],
            [
              [106, 92, 8],
              [122, 48, 8],
            ],
          ],
          CREAM,
        ) +
        limb(
          [
            [256, 26, 9],
            [296, 70, 19],
            [308, 148, 22],
            [296, 226, 19],
            [256, 272, 9],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [182, 144, 8],
            [334, 146, 8],
          ],
          SOOT,
        ) +
        patch("M328 130 368 147 328 164Z", "#5d5248", spray(338, 140, 18, 10, CHALK, 0.8)) +
        archer.paint +
        ground(406, EARTH),
    ) +
    fineLines(
      stroke("M256 26 182 142 256 272", 4, HIDE) +
        archer.lines +
        strokes(
          around(20, 488, 204, 88, 106).map(([x, y]) => [x, y, (x - 488) * 0.09, (y - 204) * 0.09]),
          4,
          CLAY,
        ) +
        limb(
          [
            [288, 128, 7],
            [326, 126, 7],
          ],
          CREAM,
        ) +
        limb(
          [
            [288, 166, 7],
            [326, 168, 7],
          ],
          CREAM,
        ) +
        dots(
          [
            [330, 330],
            [352, 338],
            [376, 330],
          ],
          5,
          BLOOD,
        ) +
        stroke("M58 180H88M60 164H92", 5, CREAM),
    )
  );
};

const fletchedTail = () => {
  const vane = (flip) =>
    `M-150 ${8 * flip}C-160 ${50 * flip}-120 ${88 * flip}-70 ${92 * flip}L150 ${92 * flip}C180 ${70 * flip} 200 ${36 * flip} 206 ${8 * flip}Z`;
  const barred = (flip, colour, light) =>
    patch(vane(flip), colour, spray(0, 60 * flip, 200, 40, light, 1)) +
    within(
      fill(vane(flip), COAL),
      limbs(
        [-120, -30, 60, 150].map((x) => [
          [x, 0, 34],
          [x - 26, 100 * flip, 38],
        ]),
        COAL,
      ),
    );
  return (
    spray(310, 210, 300, 210, "#c2662f", 0.7) +
    farHerd(
      [
        ["stag", 270, 48, 0.26],
        ["stag", 320, 58, 0.19],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      placed(
        300,
        206,
        1,
        -24,
        limbs(
          [
            [
              [-190, 0, 20],
              [-246, -20, 14],
            ],
            [
              [-190, 0, 20],
              [-246, 20, 14],
            ],
          ],
          OCHRE,
        ) +
          barred(-1, CREAM, CHALK) +
          barred(1, BONE, CREAM) +
          limb(
            [
              [-230, 0, 22],
              [0, 0, 23],
              [380, 0, 22],
            ],
            OCHRE,
          ) +
          limb(
            [
              [-220, -5, 6],
              [380, -5, 6],
            ],
            STRAW,
          ) +
          limbs(
            [-184, -170, -156, 212, 226, 240, 254].map((x) => [
              [x, -14, 12],
              [x + 3, 14, 12],
            ]),
            RED_OCHRE,
          ),
      ) +
        patch("M46 66H142L132 132H56Z", BLOOD, spray(76, 82, 34, 36, RUST, 1)) +
        shaded(oval(94, 66, 50, 14, STRAW), spray(80, 60, 34, 10, CHALK, 0.8)) +
        limb(
          [
            [112, 62, 11],
            [146, 12, 11],
          ],
          CREAM,
        ) +
        limb(
          [
            [494, 366, 20],
            [560, 300, 14],
            [592, 256, 6],
          ],
          BONE,
        ) +
        bulk(
          [
            [
              [470, 384, 34],
              [530, 356, 40],
              [576, 300, 14],
            ],
            [
              [480, 390, 30],
              [548, 376, 32],
              [598, 336, 10],
            ],
            [
              [490, 396, 26],
              [560, 394, 26],
              [604, 370, 8],
            ],
          ],
          CLAY,
          { light: STRAW, shade: HIDE },
        ),
    ) +
    fineLines(
      placed(
        300,
        206,
        1,
        -24,
        strokes(
          [-130, -104, -78, -52, -10, 12, 34, 78, 100, 122].flatMap((x) => [
            [x, -18, -14, -62],
            [x, 18, -14, 62],
          ]),
          3.4,
          HIDE,
        ),
      ) +
        stroke("M478 384Q540 370 584 310M490 394Q550 390 598 344", 4, HIDE) +
        stroke("M60 98H128", 6, CREAM) +
        stroke("M150 380Q190 350 230 372T310 366", 6, RED_OCHRE) +
        shaded(oval(138, 366, 26, 24, RED_OCHRE), "") +
        stroke(
          "M118 356Q138 346 156 356M114 368Q138 358 162 368M120 380Q138 372 156 380",
          4,
          BLOOD,
        ) +
        hand(46, 250, 0.5, -10, OCHRE),
    )
  );
};

const bowWithArrow = () =>
  spray(300, 200, 290, 200, "#d8b088", 0.6) +
  farHerd([
    ["stag", 420, 60, 0.3],
    ["stag", 478, 74, 0.22],
    ["bison", 420, 330, 0.5],
  ]) +
  pigment(
    bulk(
      [
        [
          [86, 14, 16],
          [140, 30, 26],
          [212, 80, 34],
          [252, 150, 40],
          [260, 204, 44],
          [252, 258, 40],
          [212, 328, 34],
          [140, 378, 26],
          [86, 394, 16],
        ],
      ],
      RED_OCHRE,
      { light: RUST, shade: SOOT },
    ) +
      limbs(
        [
          [
            [84, 14, 16],
            [74, 4, 9],
          ],
          [
            [84, 394, 16],
            [74, 404, 9],
          ],
        ],
        COAL,
      ) +
      bulk(
        [
          [
            [258, 172, 48],
            [260, 204, 50],
            [258, 236, 48],
          ],
        ],
        OCHRE,
        { light: STRAW, shade: HIDE },
      ) +
      limb(
        [
          [64, 204, 14],
          [300, 203, 14],
          [500, 204, 14],
        ],
        COAL,
      ) +
      patch(
        "M486 160C520 176 556 192 584 204 556 216 520 232 486 248 496 220 496 190 486 160Z",
        "#6d6157",
        spray(520, 190, 40, 16, CHALK, 0.9),
      ) +
      limb(
        [
          [474, 190, 13],
          [476, 218, 13],
        ],
        RED_OCHRE,
      ) +
      limb(
        [
          [488, 190, 13],
          [488, 218, 13],
        ],
        RED_OCHRE,
      ) +
      patch("M58 196H150L116 156H26Z", BLOOD, spray(80, 170, 50, 16, RUST, 0.9)) +
      patch("M58 212H150L116 252H26Z", HIDE, spray(80, 236, 50, 16, CLAY, 0.9)) +
      limbs(
        [
          [
            [540, 300, 7],
            [556, 256, 7],
          ],
          [
            [524, 300, 7],
            [526, 254, 7],
          ],
        ],
        SOOT,
      ) +
      limbs(
        [
          [
            [554, 274, 13],
            [562, 250, 9],
          ],
          [
            [525, 274, 13],
            [527, 248, 9],
          ],
        ],
        CREAM,
      ) +
      bulk(
        [
          [
            [536, 304, 44],
            [518, 384, 36],
          ],
        ],
        HIDE,
        { light: CLAY, shade: SOOT },
      ) +
      limb(
        [
          [516, 306, 12],
          [558, 314, 12],
        ],
        OCHRE,
      ),
  ) +
  fineLines(
    stroke("M88 16C94 100 92 160 84 204 92 250 94 310 88 392", 5, EARTH) +
      strokes(
        [
          [238, 168, 42, 0],
          [236, 184, 48, 0],
          [236, 226, 48, 0],
          [238, 242, 42, 0],
        ],
        5,
        HIDE,
      ) +
      bandsOn(
        [
          [170, 48, 2.4, 14],
          [184, 58, 2.4, 15],
          [170, 360, 0.75, 14],
          [184, 350, 0.75, 15],
        ],
        6,
        CREAM,
      ) +
      strokes(
        [
          [62, 164, 26, 26],
          [84, 164, 26, 26],
          [62, 244, 26, -26],
          [84, 244, 26, -26],
        ],
        4,
        CREAM,
      ) +
      stroke(
        "M330 100C300 60 370 30 392 70 404 110 340 126 330 90 330 56 384 46 380 84M392 92Q410 120 400 140",
        5,
        HIDE,
      ) +
      dots(
        [
          [330, 300],
          [352, 310],
          [378, 304],
        ],
        5,
        BLOOD,
      ) +
      stroke("M518 340 540 344M516 354 536 358", 5, CREAM),
  );

export const TECHS = {
  Archery: { seed: 298, draw: fullDraw },
  "Feather Ends": { seed: 299, draw: fletchedTail },
  "Bow and Arrow": { seed: 300, draw: bowWithArrow },
};
