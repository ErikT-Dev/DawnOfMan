import { lined, painted } from "../figures.mjs";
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

const templeWithGable = () => {
  const column = (x) =>
    patch(
      `M${x - 18} 190H${x + 18}L${x + 15} 318H${x - 15}Z`,
      CREAM,
      spray(x - 7, 240, 11, 80, CHALK, 1) + spray(x + 16, 260, 11, 80, CLAY, 0.9),
    ) +
    limb(
      [
        [x - 21, 186, 13],
        [x + 21, 186, 13],
      ],
      OCHRE,
    ) +
    limb(
      [
        [x - 20, 320, 12],
        [x + 20, 320, 12],
      ],
      OCHRE,
    );
  const bowl = (x) =>
    limb(
      [
        [x, 392, 14],
        [x, 316, 11],
      ],
      SOOT,
    ) +
    limb(
      [
        [x - 16, 394, 10],
        [x + 16, 394, 10],
      ],
      SOOT,
    ) +
    patch(
      `M${x - 34} 288H${x + 34}C${x + 28} 314 ${x + 12} 322 ${x} 322S${x - 28} 314 ${x - 34} 288Z`,
      HIDE,
      spray(x - 10, 292, 26, 14, CLAY, 1),
    ) +
    blaze(x, 292, 0.44);
  const dove = (x, y, look) =>
    placed(
      x,
      y,
      0.94,
      0,
      patch(
        "M-34 6C-20-6-4-8 8-4 16-16 32-14 36-2L46 2 36 6C28 20 4 22-8 12L-34 20Z",
        CREAM,
        spray(8, 0, 24, 12, CHALK, 1),
      ) +
        patch("M-6 0C-14-20-16-36-30-46-4-46 14-28 14-2Z", CREAM, spray(0, -26, 14, 18, CHALK, 1)) +
        oval(29, -4, 3, 3, COAL),
      look,
    );
  return (
    spray(300, 160, 330, 200, "#f6dc9a", 0.7) +
    hand(40, 180, 0.44, -10, BLOOD) +
    farHerd([["stag", 556, 180, 0.2, -1]]) +
    softly(
      [
        [
          [48, 246, 8],
          [62, 214, 12],
          [44, 180, 14],
        ],
        [
          [552, 246, 8],
          [538, 214, 12],
          [556, 180, 14],
        ],
      ],
      CREAM,
      2,
    ) +
    pigment(
      patch("M-10 382C150 374 440 374 610 384V420H-10Z", HIDE) +
        patch("M120 176H480V330H120Z", COAL, spray(300, 270, 80, 80, HIDE, 1)) +
        [
          [104, 324, 496, BONE],
          [82, 348, 518, CLAY],
          [58, 374, 542, BONE],
        ]
          .map(([x, y, end, colour]) =>
            patch(
              `M${x} ${y}H${end}V${y + 28}H${x}Z`,
              colour,
              spray(260, y + 4, 200, 10, CHALK, 0.8),
            ),
          )
          .join("") +
        [142, 212, 388, 458].map(column).join("") +
        bulk(
          [
            [
              [300, 316, 62],
              [300, 270, 46],
              [300, 238, 50],
            ],
            [
              [284, 238, 18],
              [256, 224, 15],
              [256, 192, 12],
            ],
            [
              [316, 238, 18],
              [344, 224, 15],
              [344, 192, 12],
            ],
            [
              [300, 214, 30],
              [300, 206, 30],
            ],
          ],
          BRIGHT,
          { light: CHALK, shade: HIDE },
        ) +
        patch(
          "M76 164 300 14 524 164Z",
          BLOOD,
          spray(260, 80, 120, 60, RUST, 1) + spray(420, 160, 140, 40, SOOT, 0.8),
        ) +
        limb(
          [
            [92, 154, 20],
            [300, 16, 22],
          ],
          CREAM,
        ) +
        limb(
          [
            [508, 154, 20],
            [300, 16, 22],
          ],
          CREAM,
        ) +
        limb(
          [
            [70, 166, 24],
            [530, 166, 24],
          ],
          OCHRE,
        ) +
        shaded(oval(300, 96, 23, 22, BRIGHT), spray(294, 90, 18, 14, CHALK, 1)) +
        limb(
          [
            [300, 138, 17],
            [262, 126, 15],
            [254, 92, 6],
          ],
          CREAM,
        ) +
        limb(
          [
            [300, 138, 17],
            [338, 126, 15],
            [346, 92, 6],
          ],
          CREAM,
        ) +
        bowl(48) +
        bowl(552) +
        dove(92, 66, 1) +
        dove(508, 66, -1),
    ) +
    fineLines(
      dots(
        [
          [110, 166],
          [150, 166],
          [190, 166],
          [230, 166],
          [270, 166],
          [330, 166],
          [370, 166],
          [410, 166],
          [450, 166],
          [490, 166],
        ],
        5,
        BLOOD,
      ) +
        strokes(
          [
            [290, 200, 0, 1],
            [310, 200, 0, 1],
          ],
          5,
          SOOT,
        ) +
        stroke("M272 300 286 288 300 300 314 288 328 300", 5, BLOOD) +
        dots(
          [
            [206, 132],
            [180, 146],
            [394, 132],
            [420, 146],
            [234, 116],
            [366, 116],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const wheelThatLifts = () => {
  const walker = inPose("running", {
    at: [420, 268],
    size: 0.6,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: RED_OCHRE,
    hair: "short",
    arms: [
      [
        [30, -40],
        [54, -66],
      ],
      [
        [34, -60],
        [68, -84],
      ],
    ],
  });
  const mason = inPose("standing", {
    at: [50, 274],
    size: 0.68,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "bun",
    arms: [
      [
        [26, -86],
        [54, -116],
      ],
      [
        [34, -76],
        [66, -100],
      ],
    ],
  });
  const rim = around(40, 418, 272, 112, 110, 0, Math.PI * 2).map(([x, y]) => [x, y, 24]);
  const course = (x, y, w, k) =>
    patch(
      `M${x} ${y}H${x + w}V${y + 34}H${x}Z`,
      ["#8d8073", "#a3968a", CLAY][k % 3],
      spray(x + w * 0.3, y + 6, w * 0.5, 16, CHALK, 0.9) +
        spray(x + w, y + 34, w * 0.6, 20, SOOT, 0.6),
    );
  return (
    spray(300, 160, 320, 180, "#f0dcae", 0.5) +
    hand(44, 48, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 330, 50, 0.24],
      ["stag", 548, 66, 0.26, -1],
    ]) +
    pigment(
      patch("M-10 386C150 376 440 378 610 388V420H-10Z", BLOOD) +
        limb(
          [
            [330, 396, 22],
            [418, 272, 20],
            [506, 396, 22],
          ],
          HIDE,
        ) +
        limb(
          [
            [418, 268, 26],
            [300, 150, 24],
            [176, 36, 21],
          ],
          HIDE,
        ) +
        limb(
          [
            [300, 150, 14],
            [418, 268, 14],
          ],
          CLAY,
        ) +
        limbs(
          around(4, 418, 272, 108, 106, 0.3, Math.PI + 0.3).map(([x, y]) => [
            [x, y, 11],
            [836 - x, 544 - y, 11],
          ]),
          OCHRE,
        ) +
        limbs([[...rim, rim[0]]], OCHRE) +
        walker.paint +
        shaded(oval(418, 272, 17, 17, SOOT)) +
        shaded(oval(176, 38, 25, 24, BRIGHT), spray(168, 30, 20, 16, CHALK, 1)) +
        oval(176, 38, 8, 8, SOOT) +
        limb(
          [
            [160, 44, 7],
            [158, 124, 7],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [196, 28, 7],
            [418, 160, 7],
          ],
          RED_OCHRE,
        ) +
        patch(
          "M98 162H218L222 232H94Z",
          "#8d8073",
          spray(130, 176, 60, 30, CHALK, 1) + spray(210, 230, 60, 30, COAL, 0.8),
        ) +
        limb(
          [
            [158, 122, 7],
            [108, 166, 7],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [158, 122, 7],
            [208, 166, 7],
          ],
          RED_OCHRE,
        ) +
        course(96, 354, 62, 0) +
        course(162, 354, 70, 2) +
        course(236, 354, 48, 1) +
        course(96, 316, 40, 1) +
        course(140, 316, 66, 0) +
        course(210, 316, 60, 2) +
        course(96, 280, 60, 2) +
        mason.paint,
    ) +
    fineLines(
      walker.lines +
        mason.lines +
        dots(around(20, 418, 272, 112, 110), 4.6, HIDE) +
        dots(
          [
            [120, 200],
            [150, 214],
            [190, 196],
            [176, 218],
          ],
          4.6,
          SOOT,
        ) +
        strokes(
          [
            [232, 176, 20, -8],
            [236, 198, 22, 0],
            [232, 220, 20, 8],
          ],
          6,
          BLOOD,
        ) +
        dots(
          [
            [30, 400],
            [300, 398],
            [418, 402],
            [560, 400],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const domeHalfClosed = () => {
  const arch = (x) =>
    patch(
      `M${x - 22} 372V312C${x - 20} 282 ${x + 20} 282 ${x + 22} 312V372Z`,
      SOOT,
      spray(x, 370, 26, 40, RED_OCHRE, 0.8),
    );
  const builder = (x, y, size, look, skin, pelt) =>
    inPose("standing", {
      at: [x, y],
      size,
      look,
      skin,
      light: skin === COAL ? HIDE : CHALK,
      shade: SOOT,
      pelt,
      hair: "short",
      arms: [
        [
          [24, -70],
          [54, -84],
        ],
        [
          [30, -56],
          [62, -66],
        ],
      ],
    });
  const builders = [
    builder(540, 84, 0.35, -1, COAL, CREAM),
    builder(520, 216, 0.42, -1, STRAW, COAL),
    builder(118, 92, 0.34, 1, COAL, OCHRE),
  ];
  const dome = "M70 248C76 110 180 34 280 34S484 110 490 248Z";
  const half = patch(dome, COAL);
  const brick = (x, y, k) =>
    patch(
      `M${x} ${y}H${x + 44}V${y + 22}H${x}Z`,
      [CREAM, BONE, CREAM, STRAW][k % 4],
      spray(x + 12, y + 4, 26, 12, CHALK, 1),
    );
  const bricks = Array.from({ length: 9 }, (unused, row) =>
    Array.from({ length: 6 }, (unusedToo, k) =>
      brick(40 + k * 48 - (row % 2) * 24, 30 + row * 25, row * 3 + k),
    ).join(""),
  ).join("");
  const ribs = [
    [
      [280, 40, 13],
      [330, 110, 13],
      [344, 248, 13],
    ],
    [
      [280, 40, 13],
      [390, 110, 13],
      [420, 248, 13],
    ],
    [
      [284, 40, 15],
      [440, 90, 15],
      [484, 248, 15],
    ],
  ];
  return (
    spray(280, 150, 330, 200, "#c98a2e", 0.5) +
    hand(42, 48, 0.46, -10, OCHRE) +
    pigment(
      patch("M-10 384C150 374 440 376 610 386V420H-10Z", SOOT) +
        patch(dome, SOOT, spray(400, 200, 90, 90, BLOOD, 1)) +
        within(
          half,
          within(
            patch("M-10-10H282V260H-10Z", COAL),
            patch("M-10-10H282V260H-10Z", CLAY) + bricks + spray(90, 230, 90, 120, HIDE, 0.6),
          ),
        ) +
        limbs(ribs, OCHRE) +
        limbs(
          [
            [
              [284, 116, 11],
              [366, 120, 11],
              [444, 126, 11],
            ],
            [
              [284, 186, 11],
              [380, 190, 11],
              [474, 194, 11],
            ],
          ],
          CLAY,
        ) +
        limb(
          [
            [52, 256, 26],
            [508, 256, 26],
          ],
          OCHRE,
        ) +
        patch(
          "M66 272H494V386H66Z",
          CREAM,
          spray(180, 290, 140, 40, CHALK, 1) + spray(440, 370, 120, 60, CLAY, 0.8),
        ) +
        [112, 180, 248, 316, 384, 450].map(arch).join("") +
        limbs(
          [
            [
              [508, 392, 12],
              [508, 60, 11],
            ],
            [
              [582, 392, 12],
              [582, 60, 11],
            ],
          ],
          CLAY,
        ) +
        limbs(
          [
            [
              [494, 134, 13],
              [598, 134, 13],
            ],
            [
              [494, 278, 13],
              [598, 278, 13],
            ],
          ],
          STRAW,
        ) +
        limb(
          [
            [510, 380, 8],
            [580, 290, 8],
          ],
          CLAY,
        ) +
        limb(
          [
            [510, 264, 8],
            [580, 146, 8],
          ],
          CLAY,
        ) +
        painted(builders),
    ) +
    fineLines(
      lined(builders) +
        dots(
          [
            [80, 256],
            [130, 256],
            [180, 256],
            [230, 256],
            [280, 256],
            [330, 256],
            [380, 256],
            [430, 256],
            [480, 256],
          ],
          5,
          BLOOD,
        ) +
        dots(
          [
            [30, 400],
            [140, 398],
            [260, 402],
            [400, 398],
            [560, 402],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Temple: { seed: 450, draw: templeWithGable },
  Engineering: { seed: 451, draw: wheelThatLifts },
  Architecture: { seed: 452, draw: domeHalfClosed },
};
