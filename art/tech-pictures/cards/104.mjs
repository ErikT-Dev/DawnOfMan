import { ground, stagAt } from "../background.mjs";
import { face, lined, painted } from "../figures.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
import {
  BLOOD,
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
import { farHerd, grass, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const familyBeforeSun = () => {
  const walk = [
    [
      [-24, 62],
      [-46, 122],
      [-22, 134],
    ],
    [
      [28, 58],
      [30, 128],
      [54, 138],
    ],
  ];
  const walker = (x, y, size, looks) =>
    inPose("standing", { at: [x, y], size, skin: COAL, light: HIDE, legs: walk, ...looks });
  const file = [
    walker(92, 226, 0.98, {
      pelt: CREAM,
      hair: "bun",
      arms: [
        [
          [-20, -40],
          [10, -18],
        ],
        [
          [34, -34],
          [70, -20],
        ],
      ],
    }),
    walker(206, 270, 0.62, {
      pelt: RED_OCHRE,
      hair: "short",
      arms: [
        [
          [-34, -60],
          [-66, -92],
        ],
        [
          [40, -70],
          [78, -92],
        ],
      ],
    }),
    walker(322, 218, 1.04, {
      pelt: BLOOD,
      hair: "long",
      arms: [
        [
          [-30, -34],
          [-52, 4],
        ],
        [
          [32, -30],
          [70, -14],
        ],
      ],
    }),
    walker(470, 208, 1.12, {
      pelt: CREAM,
      hair: "short",
      arms: [
        [
          [-34, -36],
          [-60, 0],
        ],
        [
          [36, -40],
          [68, -64],
        ],
      ],
    }),
  ];
  return (
    hand(44, 48, 0.54, -10, BLOOD) +
    farHerd([["stag", 556, 90, 0.24, -1]]) +
    pigment(
      shaded(oval(300, 246, 236, 226, BRIGHT), spray(300, 170, 200, 170, STRAW, 1)) +
        patch(
          "M-10 346C120 334 460 338 610 344V420H-10Z",
          BLOOD,
          spray(300, 344, 260, 24, RUST, 0.9),
        ) +
        limbs(
          [
            [
              [84, 366, 26],
              [40, 396, 40],
              [10, 426, 40],
            ],
            [
              [206, 360, 18],
              [180, 386, 26],
              [160, 420, 26],
            ],
            [
              [326, 366, 26],
              [300, 396, 40],
              [284, 430, 42],
            ],
            [
              [480, 366, 28],
              [500, 396, 42],
              [520, 430, 44],
            ],
          ],
          SOOT,
        ) +
        patch(
          "M18 108C40 96 66 100 72 116 76 146 72 178 62 192 40 200 22 194 14 182 8 156 10 126 18 108Z",
          HIDE,
          spray(36, 116, 30, 40, CLAY, 1),
        ) +
        limb(
          [
            [542, 372, 10],
            [548, 220, 10],
            [552, 90, 10],
          ],
          SOOT,
        ) +
        patch("M552 36C568 62 566 80 552 98 538 80 538 62 552 36Z", CREAM) +
        painted(file) +
        patch(
          "M278 118C300 112 312 130 308 166 304 190 290 200 276 194 262 170 262 130 278 118Z",
          CREAM,
          spray(278, 130, 20, 30, CHALK, 1),
        ) +
        oval(284, 104, 17, 18, RUST) +
        limb(
          [
            [272, 94, 10],
            [284, 86, 12],
            [298, 92, 8],
          ],
          COAL,
        ),
    ) +
    fineLines(
      lined(file) +
        stroke("M264 140 308 150M264 160 306 170", 5, BLOOD) +
        dots([[290, 104]], 2.6, COAL) +
        stroke("M14 130 72 138M12 160 70 166", 5, OCHRE),
    )
  );
};

const talkMadeOfBeasts = () => {
  const speaker = (x, look, skin, light, hair) =>
    face({ at: [x, 262], size: 3.1, look, skin, light, hair, mark: CREAM });
  const [teller, hearer] = [
    speaker(82, 1, RUST, STRAW, "bun"),
    speaker(518, -1, OCHRE, CHALK, "short"),
  ];
  const swift = [
    [
      [-30, 6, 6],
      [0, 0, 20],
      [28, -4, 12],
      [44, -2, 4],
    ],
    [
      [0, 0, 18],
      [-16, -26, 13],
      [-46, -44, 4],
    ],
    [
      [4, 0, 16],
      [14, -30, 12],
      [2, -60, 4],
    ],
  ];
  return (
    spray(300, 150, 260, 190, "#c2662f", 0.7) +
    softly(
      [
        [
          [190, 300, 26],
          [220, 210, 60],
          [290, 130, 90],
          [380, 150, 70],
          [412, 260, 40],
        ],
      ],
      CLAY,
      20,
    ) +
    hand(300, 372, 0.5, 0, OCHRE) +
    farHerd(
      [
        ["bison", 40, 60, 0.4],
        ["stag", 556, 56, 0.22, -1],
      ],
      CLAY,
      0.5,
    ) +
    pigment(
      limbs(
        [
          [
            [40, 380, 150],
            [30, 440, 210],
          ],
          [
            [60, 330, 96],
            [44, 390, 120],
          ],
        ],
        RUST,
      ) +
        limbs(
          [
            [
              [560, 380, 150],
              [570, 440, 210],
            ],
            [
              [540, 330, 96],
              [556, 390, 120],
            ],
          ],
          OCHRE,
        ) +
        teller.paint +
        hearer.paint +
        placed(224, 206, 0.9, -12, limbs(swift, CHALK)) +
        stagAt(300, 108, 0.5, CREAM) +
        placed(
          424,
          184,
          0.98,
          58,
          limb(
            [
              [-42, 0, 6],
              [0, 0, 34],
              [40, 0, 10],
            ],
            CHALK,
          ) + fill("M-34 0-62-20-56 0-62 20Z", CHALK),
        ) +
        limb(
          [
            [176, 300, 12],
            [198, 304, 8],
          ],
          BLOOD,
        ),
    ) +
    fineLines(
      teller.lines +
        hearer.lines +
        dots(
          [
            [214, 276],
            [228, 254],
            [246, 238],
            [416, 250],
            [414, 270],
            [410, 290],
            [250, 60],
            [374, 62],
            [346, 200],
            [276, 180],
          ],
          6,
          CREAM,
        ) +
        placed(
          424,
          184,
          0.98,
          58,
          stroke("M-12-14V14M4-15V15", 5, BLOOD) + dots([[22, -3]], 3.6, COAL),
        ) +
        stroke("M282 88 296 112M304 84 316 110", 4, BLOOD),
    )
  );
};

const childSaysSun = () => {
  const sun = (x, y, size, count) =>
    placed(
      x,
      y,
      size,
      0,
      shaded(oval(0, 0, 66, 66, RED_OCHRE), spray(-16, -18, 60, 56, RUST, 1)) +
        limbs(
          around(count, 0, 0, 90, 90).map(([px, py]) => [
            [px, py, 16],
            [px * 1.36, py * 1.36, 9],
          ]),
          BLOOD,
        ),
    );
  const teacher = inPose("standing", {
    at: [98, 240],
    size: 1.16,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "long",
    arms: [
      [
        [24, -30],
        [52, 8],
      ],
      [
        [58, -98],
        [118, -132],
      ],
    ],
  });
  const child = inPose("standing", {
    at: [228, 304],
    size: 0.68,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [34, -40],
        [54, -76],
      ],
      [
        [44, -80],
        [92, -104],
      ],
    ],
  });
  return (
    spray(440, 130, 230, 180, "#fbecc0", 0.9) +
    hand(44, 350, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 536, 330, 0.28, -1],
      ["stag", 590, 340, 0.22, -1],
    ]) +
    pigment(
      ground(402, HIDE) +
        sun(472, 118, 1.02, 14) +
        sun(300, 216, 0.2, 7) +
        sun(350, 268, 0.32, 9) +
        sun(434, 316, 0.46, 11) +
        teacher.paint +
        child.paint +
        oval(260, 218, 9, 11, BLOOD),
    ) +
    fineLines(
      teacher.lines +
        child.lines +
        dots(around(12, 472, 118, 44, 44), 5, OCHRE) +
        dots(around(6, 472, 118, 22, 22), 5, CREAM) +
        dots(
          [
            [278, 214],
            [292, 214],
          ],
          4,
          HIDE,
        ) +
        grass(5, 396, SOOT),
    )
  );
};

export const TECHS = {
  Band: { seed: 307, draw: familyBeforeSun },
  Language: { seed: 308, draw: talkMadeOfBeasts },
  Words: { seed: 309, draw: childSaysSun },
};
