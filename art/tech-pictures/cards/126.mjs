import { face, lined, painted, turned } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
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
import { bandsOn, bulk, farHerd, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const runnersWithLitter = () => {
  const team = [
    inPose("running", {
      at: [100, 222],
      skin: COAL,
      light: HIDE,
      hair: "short",
      pelt: OCHRE,
      arms: [
        [
          [36, -20],
          [80, 14],
        ],
        [
          [30, -14],
          [70, 18],
        ],
      ],
    }),
    inPose("running", {
      at: [470, 222],
      skin: COAL,
      light: HIDE,
      hair: "bun",
      pelt: CREAM,
      arms: [
        [
          [-10, -24],
          [-54, 14],
        ],
        [
          [0, -14],
          [-46, 18],
        ],
      ],
    }),
  ];
  const wounded = turned(
    face({ at: [0, 0], size: 0.98, skin: RUST, light: STRAW, hair: "short" }),
    234,
    184,
    1,
    -80,
  );
  return (
    spray(300, 200, 330, 180, "#c2562f", 0.65) +
    hand(330, 50, 0.52, 0, OCHRE) +
    farHerd(
      [
        ["stag", 254, 72, 0.24],
        ["stag", 408, 72, 0.24, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch("M-10 336C140 326 460 326 612 336V420H-10Z", SOOT, spray(300, 336, 320, 22, HIDE, 1)) +
        limb(
          [
            [118, 230, 12],
            [472, 230, 12],
          ],
          HIDE,
        ) +
        painted(team) +
        limbs(
          [
            [
              [272, 206, 17],
              [282, 256, 15],
              [298, 288, 12],
            ],
            [
              [298, 288, 9],
              [304, 302, 7],
            ],
          ],
          RUST,
        ) +
        wounded.paint +
        patch(
          "M262 172C300 150 360 162 398 176 416 184 424 200 424 224H258C254 204 254 186 262 172Z",
          CREAM,
          spray(310, 166, 90, 30, CHALK, 1) + spray(360, 224, 110, 24, CLAY, 0.9),
        ) +
        shaded(oval(318, 190, 23, 15, RED_OCHRE), spray(314, 188, 14, 9, BLOOD, 1)) +
        patch(
          "M188 214H438C430 238 410 250 390 252H230C210 250 194 238 188 214Z",
          BRIGHT,
          spray(270, 218, 110, 14, STRAW, 1) + spray(330, 252, 130, 18, HIDE, 1),
        ) +
        limb(
          [
            [124, 240, 13],
            [476, 240, 13],
          ],
          STRAW,
        ) +
        placed(
          300,
          372,
          1,
          -8,
          shaded(oval(0, 0, 64, 26, RED_OCHRE), spray(-16, -10, 50, 18, RUST, 1)) +
            oval(0, -2, 17, 8, CREAM),
        ),
    ) +
    fineLines(
      lined(team) +
        wounded.lines +
        strokes(
          [
            [212, 160, 14, -4],
            [212, 168, 16, -4],
          ],
          8,
          CREAM,
        ) +
        dots([[222, 162]], 5, BLOOD) +
        stroke("M344 160Q352 192 346 212M374 166Q382 192 378 212", 6, BLOOD) +
        strokes(
          [
            [36, 110, -36, 0],
            [24, 140, -34, 0],
            [30, 300, -40, 4],
          ],
          6,
          CREAM,
        ) +
        dots(
          [
            [300, 312],
            [304, 326],
            [296, 338],
          ],
          4.4,
          BLOOD,
        ) +
        dots(
          [
            [60, 372],
            [120, 384],
            [200, 374],
            [400, 386],
            [470, 372],
            [550, 382],
          ],
          5,
          CLAY,
        ) +
        dots(around(10, 300, 372, 48, 19), 3.6, OCHRE),
    )
  );
};

const threeGenerations = () => {
  const seated = (x, y, size, robe, robeLight, skin, light, hair, hairColour = COAL) => {
    const head = face({ at: [0, -122], size: 1.06, isFront: true, skin, light, hair, hairColour });
    return {
      paint: placed(
        x,
        y,
        size,
        0,
        limb(
          [
            [0, -100, 28],
            [0, -80, 34],
          ],
          skin,
        ) +
          patch(
            "M-30-90C-60-78-78-30-98 16-50 30 50 30 98 16 78-30 60-78 30-90 12-78-12-78-30-90Z",
            robe,
            spray(-26, -56, 60, 50, robeLight, 1) + spray(0, 26, 110, 34, SOOT, 0.7),
          ) +
          limbs(
            [
              [
                [-62, -34, 25],
                [-34, -8, 22],
                [-4, -4, 17],
              ],
              [
                [62, -34, 25],
                [34, -8, 22],
                [4, -4, 17],
              ],
            ],
            skin,
          ) +
          head.paint,
      ),
      lines: placed(
        x,
        y,
        size,
        0,
        head.lines +
          dots(
            [
              [-22, -78],
              [-11, -72],
              [0, -70],
              [11, -72],
              [22, -78],
            ],
            4.6,
            CREAM,
          ) +
          bandsOn(
            [
              [-40, -16, 2.2, 10],
              [40, -16, 0.95, 10],
            ],
            5,
            CREAM,
          ) +
          (y < 300 ? "" : stroke("M-84 10Q0 28 84 10", 5, robe === CREAM ? BLOOD : OCHRE)),
      ),
    };
  };
  const family = [
    seated(300, 244, 1, BLOOD, RUST, OCHRE, CHALK, "bun", CREAM),
    seated(196, 330, 1.02, CREAM, CHALK, HIDE, CLAY, "short"),
    seated(404, 330, 1.02, BRIGHT, STRAW, RUST, STRAW, "long"),
    seated(300, 378, 0.66, RED_OCHRE, RUST, OCHRE, CHALK, "short"),
  ];
  const pig = [
    [
      [522, 356, 36],
      [552, 354, 40],
      [580, 358, 34],
    ],
    [
      [524, 358, 26],
      [502, 364, 20],
      [492, 368, 13],
    ],
    [
      [528, 368, 11],
      [528, 392, 8],
    ],
    [
      [576, 370, 11],
      [576, 392, 8],
    ],
  ];
  return (
    spray(300, 200, 330, 200, "#fbecc0", 0.5) +
    farHerd([
      ["stag", 40, 200, 0.22],
      ["stag", 562, 200, 0.22, -1],
    ]) +
    pigment(
      patch("M-10 386C150 378 440 380 610 388V420H-10Z", EARTH) +
        patch(
          "M76 90H524V400H76Z",
          BONE,
          spray(130, 160, 90, 110, CHALK, 1) + spray(480, 360, 80, 90, CLAY, 0.9),
        ) +
        patch(
          "M104 400V160C110 118 490 118 496 160V400Z",
          COAL,
          spray(300, 210, 170, 120, EARTH, 1),
        ) +
        patch(
          "M20 100C60 60 90 26 116-8H484C510 26 540 60 580 100 400 86 200 86 20 100Z",
          HIDE,
          spray(230, 20, 200, 40, CLAY, 1),
        ) +
        painted(family) +
        bulk(pig, CLAY, { light: STRAW, shade: HIDE }) +
        limb(
          [
            [518, 340, 10],
            [510, 350, 5],
          ],
          HIDE,
        ) +
        patch("M8 340H66L58 392H16Z", BLOOD, spray(26, 346, 30, 26, RUST, 1)) +
        [22, 38, 54]
          .map((x) => shaded(oval(x, 336, 12, 11, CREAM), spray(x - 3, 332, 9, 7, CHALK, 1)))
          .join(""),
    ) +
    fineLines(
      lined(family) +
        stroke(
          "M130 20 100 80M190 14 172 78M250 12 242 76M350 12 358 76M410 14 428 78M470 20 500 80",
          6,
          OCHRE,
        ) +
        dots(
          [
            [90, 150],
            [90, 190],
            [90, 230],
            [90, 270],
            [90, 310],
            [510, 150],
            [510, 190],
            [510, 230],
            [510, 270],
            [510, 310],
          ],
          6,
          RED_OCHRE,
        ) +
        dots([[508, 360]], 3, COAL) +
        stroke("M12 360Q36 370 62 360", 5, OCHRE) +
        stroke("M596 350q10-6 8 6", 4, CLAY),
    )
  );
};

const pansAroundThePot = () =>
  spray(150, 240, 200, 180, "#d08a50", 0.55) +
  hand(562, 52, 0.52, 8, BLOOD) +
  farHerd([
    ["stag", 250, 60, 0.24],
    ["stag", 296, 72, 0.18],
  ]) +
  pigment(
    patch("M-10 390C150 382 440 384 610 392V420H-10Z", EARTH) +
      limbs(
        [
          [
            [70, 270, 18],
            [48, 396, 14],
          ],
          [
            [230, 270, 18],
            [252, 396, 14],
          ],
        ],
        SOOT,
      ) +
      patch(
        "M46 150H254C274 210 256 270 204 290H96C44 270 26 210 46 150Z",
        RED_OCHRE,
        spray(100, 180, 80, 70, RUST, 1) + spray(170, 294, 120, 50, SOOT, 0.9),
      ) +
      shaded(oval(150, 150, 108, 23, OCHRE), spray(130, 146, 70, 14, CHALK, 1)) +
      limb(
        [
          [40, 274, 15],
          [260, 274, 15],
        ],
        COAL,
      ) +
      [
        [104, 150],
        [150, 156],
        [190, 146],
      ]
        .map(([x, y]) => oval(x, y, 13, 8, HIDE))
        .join("") +
      limb(
        [
          [356, 118, 15],
          [420, 62, 15],
          [484, 0, 17],
        ],
        HIDE,
      ) +
      patch(
        "M290 90C310 104 344 134 374 146 366 180 330 190 306 172 282 152 278 116 290 90Z",
        CLAY,
        spray(306, 128, 26, 34, STRAW, 1) + spray(346, 180, 40, 20, HIDE, 0.9),
      ) +
      limb(
        [
          [500, 176, 19],
          [612, 136, 20],
        ],
        HIDE,
      ) +
      shaded(
        oval(440, 200, 76, 58, BRIGHT),
        spray(416, 176, 60, 40, CHALK, 1) + spray(466, 252, 80, 34, HIDE, 1),
      ) +
      [
        [400, 184],
        [430, 172],
        [462, 172],
        [488, 188],
        [396, 212],
        [428, 204],
        [460, 206],
        [488, 218],
        [418, 234],
        [452, 238],
      ]
        .map(([x, y]) => oval(x, y, 8, 7, COAL))
        .join("") +
      limb(
        [
          [520, 334, 21],
          [614, 318, 22],
        ],
        COAL,
      ) +
      shaded(oval(420, 340, 130, 40, COAL), spray(390, 326, 100, 22, "#8d8073", 0.9)) +
      [
        [366, 332, 28, 11],
        [430, 344, 30, 12],
        [476, 328, 24, 10],
      ]
        .map(([x, y, rx, ry]) =>
          shaded(oval(x, y, rx, ry, OCHRE), spray(x - 6, y - 4, rx, ry * 0.8, CHALK, 1)),
        )
        .join("") +
      [
        [38, 48, 1],
        [86, 66, 0.86],
      ]
        .map(([x, y, size]) =>
          placed(
            x,
            y,
            size,
            10,
            limb(
              [
                [0, -14, 9],
                [4, -44, 5],
              ],
              HIDE,
            ) +
              patch(
                "M0-26C12-14 30-6 30 10 28 28 12 32 0 32S-28 28-30 10C-30-6-12-14 0-26Z",
                BLOOD,
                spray(-8, 2, 18, 20, STRAW, 0.9),
              ),
          ),
        )
        .join(""),
  ) +
  blaze(150, 396, 0.76) +
  `<g opacity=".8">${softly(
    [
      [
        [126, 122, 8],
        [116, 98, 11],
        [130, 72, 14],
      ],
      [
        [176, 120, 8],
        [188, 94, 11],
        [174, 66, 14],
      ],
    ],
    "#6d6157",
    2,
  )}</g>` +
  fineLines(
    stroke("M40 212Q150 236 260 212", 8, CREAM) +
      stroke("M62 246 84 232 106 250 128 236 150 254 172 236 194 250 216 232 238 246", 6, OCHRE) +
      strokes(
        [
          [400, 74, 12, 12],
          [414, 62, 12, 12],
          [428, 50, 12, 12],
        ],
        5,
        OCHRE,
      ) +
      strokes(
        [
          [540, 154, 6, 18],
          [558, 148, 6, 18],
        ],
        5,
        OCHRE,
      ) +
      stroke("M28 40Q36 56 32 72M46 40Q44 56 46 70", 3, CREAM) +
      dots(
        [
          [300, 260],
          [320, 276],
          [280, 278],
          [560, 250],
          [576, 270],
          [548, 274],
        ],
        5,
        BLOOD,
      ) +
      strokes(
        [
          [290, 402, 40, 0],
          [380, 400, 60, 2],
          [500, 402, 50, -2],
        ],
        5,
        CLAY,
      ),
  );

export const TECHS = {
  Stretcher: { seed: 377, draw: runnersWithLitter },
  Household: { seed: 378, draw: threeGenerations },
  "Cooking Items": { seed: 379, draw: pansAroundThePot },
};
