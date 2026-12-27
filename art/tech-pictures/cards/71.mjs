import { ground } from "../background.mjs";
import { lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { fur } from "../fur.mjs";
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
import { bulk, farHerd, hairs, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const dancersAtTheBison = () => {
  const dancer = (x, y, skin, pelt) => ({
    ...inPose("running", {
      at: [x, y],
      size: 0.66,
      look: -1,
      skin,
      light: STRAW,
      pelt,
      hair: "long",
      chest: [14, -78],
      head: [30, -140],
      arms: [
        [
          [56, -108],
          [84, -156],
        ],
        [
          [-34, -86],
          [-58, -122],
        ],
      ],
      legs: [
        [
          [-30, 56],
          [-70, 104],
          [-54, 122],
        ],
        [
          [54, 14],
          [44, 74],
          [72, 82],
        ],
      ],
    }),
    torch: [x - 55, y - 103],
  });
  const dancers = [dancer(496, 142, RUST, CREAM), dancer(528, 322, CLAY, BLOOD)];
  const rump = [
    [
      [86, 206, 104],
      [160, 192, 122],
      [230, 190, 150],
    ],
  ];
  const mane = [
    [
      [214, 150, 120],
      [262, 158, 176],
      [300, 190, 150],
    ],
    [
      [300, 190, 140],
      [346, 220, 104],
      [366, 252, 66],
    ],
    [
      [330, 270, 60],
      [326, 306, 34],
      [318, 334, 10],
    ],
  ];
  const darts = [
    [150, 176, -34],
    [196, 150, -14],
    [250, 156, 12],
    [102, 206, -48],
  ];
  return (
    spray(210, 180, 280, 210, "#c2662f", 0.65) +
    pigment(
      limbs(
        [
          [
            [112, 240, 40],
            [118, 306, 24],
            [112, 366, 18],
          ],
          [
            [262, 250, 38],
            [258, 316, 22],
            [264, 368, 17],
          ],
        ],
        CLAY,
      ) +
        limb(
          [
            [46, 184, 14],
            [22, 226, 11],
            [28, 276, 17],
          ],
          BONE,
        ) +
        bulk(
          [
            ...rump,
            [
              [72, 232, 50],
              [62, 306, 26],
              [70, 370, 19],
            ],
            [
              [296, 260, 40],
              [306, 318, 23],
              [300, 368, 18],
            ],
          ],
          CREAM,
          { light: CHALK, shade: HIDE },
        ) +
        bulk(mane, BLOOD, { light: RUST, shade: SOOT }) +
        limbs(
          [
            [
              [316, 138, 24],
              [306, 98, 18],
              [336, 66, 6],
            ],
            [
              [362, 166, 23],
              [402, 144, 17],
              [406, 98, 6],
            ],
          ],
          CHALK,
        ) +
        dancers
          .map(
            ({ torch: [x, y] }) =>
              limb(
                [
                  [x + 8, y + 40, 10],
                  [x - 4, y - 12, 12],
                ],
                OCHRE,
              ) + blaze(x - 5, y - 6, 0.44),
          )
          .join("") +
        painted(dancers) +
        darts
          .map(([x, y, turn]) =>
            placed(
              x,
              y,
              1,
              turn,
              limb(
                [
                  [0, 0, 9],
                  [0, -112, 8],
                ],
                COAL,
              ) +
                oval(0, 2, 15, 11, RED_OCHRE) +
                limbs(
                  [
                    [
                      [0, -96, 9],
                      [-13, -116, 12],
                    ],
                    [
                      [0, -96, 9],
                      [13, -116, 12],
                    ],
                  ],
                  OCHRE,
                ),
            ),
          )
          .join("") +
        ground(398, EARTH),
    ) +
    fineLines(
      lined(dancers) +
        hairs(mane, 6, 70, [5, 18], [COAL, CLAY]) +
        hairs(rump, 9, 22, [-10, 8], [HIDE, CLAY]) +
        oval(346, 204, 9, 7, CREAM) +
        dots([[349, 204]], 5, COAL) +
        oval(376, 254, 6, 8, COAL) +
        stroke("M150 188V220M196 164V198M250 170V200M102 216V244", 7, RED_OCHRE) +
        dots(
          [
            [448, 384],
            [468, 392],
            [430, 396],
          ],
          5,
          RUST,
        ),
    )
  );
};

const facesInThings = () => {
  const clump = (x, y, wide, tall, colour, light) =>
    shaded(
      oval(x, y, wide, tall, colour),
      spray(x - wide * 0.3, y - tall * 0.4, wide * 0.8, tall * 0.7, light, 0.85) +
        spray(x + 10, y + tall, wide, tall * 0.7, COAL, 0.7),
    );
  const crown = [
    [202, 112, 58, 34],
    [396, 112, 58, 34],
    [236, 58, 60, 38],
    [366, 58, 60, 38],
    [300, 32, 66, 38],
    [300, 88, 48, 26],
  ];
  const river =
    "M610 6C560 30 480 20 452 60 430 104 500 122 508 160 512 200 440 214 430 264 424 320 474 350 440 420H610Z";
  const looks = (x, y, size, mouth) => ({
    paint: placed(x, y, size, 0, oval(-32, 0, 21, 14, CHALK) + oval(32, 0, 21, 14, CHALK)),
    lines: placed(
      x,
      y,
      size,
      0,
      dots(
        [
          [-30, 1],
          [30, 1],
        ],
        8,
        COAL,
      ) + mouth,
    ),
  });
  const faces = [
    looks(108, 268, 1.05, stroke("M-58-24-14-20M58-24 14-20M-34 58H34", 8, CREAM)),
    looks(300, 218, 0.8, stroke("M-30 60Q0 84 30 60M0 14V38", 8, CREAM)),
    looks(528, 262, 0.95, stroke("M-28 48Q0 70 28 48", 8, CREAM)),
  ];
  return (
    spray(300, 220, 320, 190, "#f8e4a8", 0.55) +
    hand(48, 60, 0.58, -10, BLOOD) +
    farHerd([["bison", 106, 140, 0.36]]) +
    pigment(
      patch(
        "M14 412C6 330 20 236 66 200 110 176 162 200 186 250 210 300 206 370 202 412Z",
        SOOT,
        spray(80, 230, 70, 50, CLAY, 0.75) + spray(170, 380, 70, 70, COAL, 0.9),
      ) +
        patch(
          river,
          HIDE,
          spray(560, 40, 90, 50, CLAY, 0.8) + spray(500, 420, 120, 80, SOOT, 0.9),
        ) +
        bulk(
          [
            [
              [300, 180, 80],
              [300, 240, 88],
              [300, 330, 84],
              [300, 400, 130],
            ],
            [
              [284, 190, 34],
              [244, 142, 24],
              [206, 120, 14],
            ],
            [
              [316, 190, 34],
              [356, 142, 24],
              [394, 120, 14],
            ],
            [
              [300, 180, 34],
              [300, 100, 20],
            ],
          ],
          RED_OCHRE,
          { light: RUST, shade: SOOT },
        ) +
        crown
          .map(([x, y, wide, tall], k) =>
            clump(x, y, wide, tall, k % 2 ? COAL : SOOT, k % 2 ? HIDE : CLAY),
          )
          .join("") +
        faces.map(({ paint }) => paint).join("") +
        ground(404, EARTH),
    ) +
    fineLines(
      crown
        .map(([x, y, wide, tall], k) =>
          dots(around(7, x, y, wide * 0.62, tall * 0.55, k), 5, k % 2 ? OCHRE : CREAM),
        )
        .join("") +
        faces.map(({ lines }) => lines).join("") +
        within(
          fill(river, COAL),
          ripples(
            [
              [446, 50, 7],
              [450, 84, 6],
              [470, 132, 6],
              [480, 172, 5],
              [420, 346, 8],
              [430, 378, 8],
            ],
            7,
            CREAM,
          ),
        ) +
        placed(
          566,
          208,
          0.5,
          -20,
          fill("M-44 0C-24-22 14-24 40 0 14 24-24 22-44 0ZM-36 0-66-20-58 0-66 20Z", STRAW),
        ) +
        stroke(
          "M266 330C270 350 264 372 256 392M336 330C332 350 338 372 346 392M300 310V344",
          5,
          SOOT,
        ) +
        strokes(
          [
            [40, 340, 24, 10],
            [150, 232, 20, 14],
            [64, 226, 22, -10],
          ],
          5,
          CLAY,
        ) +
        dots(
          [
            [226, 390],
            [240, 382],
            [240, 396],
            [386, 392],
            [374, 384],
          ],
          7,
          BLOOD,
        ),
    )
  );
};

const wolfAhead = () => {
  const walker = inPose("standing", {
    at: [98, 270],
    size: 0.78,
    skin: COAL,
    light: "#8a4a2a",
    pelt: "#e8a030",
    hair: "long",
    arms: [
      [
        [30, -30],
        [58, -52],
      ],
      [
        [46, -44],
        [82, -64],
      ],
    ],
    legs: [
      [
        [-24, 60],
        [-52, 122],
        [-30, 134],
      ],
      [
        [28, 58],
        [34, 130],
        [60, 138],
      ],
    ],
  });
  const wolf = [
    [
      [258, 222, 78],
      [330, 222, 84],
      [400, 208, 104],
      [440, 194, 96],
    ],
    [
      [430, 184, 100],
      [472, 156, 84],
      [500, 144, 66],
    ],
    [
      [500, 146, 62],
      [534, 160, 36],
      [562, 170, 22],
    ],
    [
      [476, 122, 28],
      [470, 92, 7],
    ],
    [
      [506, 120, 26],
      [512, 90, 7],
    ],
    [
      [250, 228, 62],
      [226, 280, 36],
      [250, 320, 21],
      [234, 362, 18],
      [254, 368, 14],
    ],
    [
      [284, 236, 54],
      [296, 288, 32],
      [322, 318, 20],
      [316, 362, 18],
      [336, 368, 14],
    ],
    [
      [402, 234, 52],
      [390, 296, 28],
      [374, 360, 18],
      [392, 368, 14],
    ],
    [
      [436, 226, 50],
      [458, 290, 28],
      [474, 354, 18],
      [496, 360, 14],
    ],
    [
      [240, 210, 34],
      [200, 232, 44],
      [176, 282, 38],
      [170, 322, 7],
    ],
  ];
  return (
    spray(370, 200, 260, 210, "#e8c0a0", 0.75) +
    spray(370, 200, 180, 120, "#fff4e0", 0.7) +
    pigment(
      shaded(
        limbs(wolf, "#fbf6ea"),
        spray(330, 262, 130, 40, "#b0a090", 0.7) + spray(232, 300, 40, 60, "#c0b0a0", 0.5),
      ) +
        limb(
          [
            [168, 170, 9],
            [150, 404, 9],
          ],
          "#e8b050",
        ) +
        walker.paint,
    ) +
    fineLines(
      walker.lines +
        fur(9, 34, 258, 196, 190, 50, -15, 6, 3.4, ["#a89888", "#cfc4b4"]) +
        fur(3, 16, 430, 150, 50, 80, -9, 15, 3.6, ["#a89888"]) +
        fur(5, 9, 178, 236, 30, 50, -6, 15, 3.4, ["#a89888"]) +
        fill("M506 142 528 140 524 153Z", COAL) +
        oval(566, 166, 9, 8, COAL) +
        stroke("M528 176 556 178", 4, COAL) +
        [
          [196, 384],
          [262, 394],
          [340, 388],
          [410, 396],
          [486, 388],
          [556, 394],
        ]
          .map(([x, y]) =>
            placed(
              x,
              y,
              0.62,
              74,
              oval(0, 5, 11, 9, "#f8e8c8") +
                dots(
                  [
                    [-13, -8],
                    [-5, -15],
                    [5, -15],
                    [13, -8],
                  ],
                  5,
                  "#f8e8c8",
                ),
            ),
          )
          .join("") +
        stroke(
          "M210 40C260 24 300 56 350 38M500 30C530 18 560 44 596 30M560 220C574 214 588 226 600 218",
          6,
          "#e0c0a8",
        ),
    )
  );
};

export const TECHS = {
  "Hunting Rituals": { seed: 208, draw: dancersAtTheBison },
  Animism: { seed: 209, draw: facesInThings },
  "Spirit Guide": { seed: 210, draw: wolfAhead },
};
