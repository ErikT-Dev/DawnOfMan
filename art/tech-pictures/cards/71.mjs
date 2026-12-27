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
import { bulk, farHerd, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, shape, within } from "../shapes.mjs";
import { inked, rimmedLimbs } from "../small_parts.mjs";

const dancersAtTheBison = () => {
  const dancer = (x, y, look, skin, pelt, size) => ({
    ...inPose("running", {
      at: [x, y],
      size,
      look,
      skin,
      light: "#e08a50",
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
    torch: [x + 84 * look * size, y - 156 * size],
  });
  const dancers = [
    dancer(484, 150, -1, "#c86a34", "#f4e8cc", 0.62),
    dancer(528, 326, -1, "#e08a48", "#8c2a17", 0.62),
  ];
  const body = shape([
    [34, 216],
    [56, 160],
    [118, 142],
    [172, 92],
    [230, 72],
    [282, 96],
    [312, 150],
    [300, 236],
    [262, 272],
    [200, 262],
    [120, 250],
    [58, 262],
  ]);
  const mane = shape([
    [176, 92],
    [230, 66],
    [284, 92],
    [330, 136],
    [378, 176],
    [398, 232],
    [386, 262],
    [356, 268],
    [334, 312],
    [308, 290],
    [286, 318],
    [262, 276],
    [226, 290],
    [218, 230],
    [184, 180],
  ]);
  return (
    spray(210, 180, 250, 200, "#c8783c", 0.8) +
    pigment(
      limbs(
        [
          [
            [72, 236, 40],
            [64, 300, 22],
            [72, 356, 16],
          ],
          [
            [112, 246, 34],
            [116, 302, 20],
            [110, 352, 15],
          ],
          [
            [256, 250, 34],
            [252, 308, 20],
            [258, 356, 16],
          ],
          [
            [298, 250, 32],
            [306, 306, 19],
            [300, 350, 15],
          ],
          [
            [46, 190, 12],
            [24, 226, 9],
            [30, 270, 14],
          ],
        ],
        "#f0dcb0",
      ) +
        inked(body, "#f0dcb0", spray(110, 250, 100, 30, "#a4562c", 0.8), 8) +
        inked(mane, "#7a2414", spray(270, 120, 70, 50, "#c8603c", 0.7), 6) +
        rimmedLimbs(
          [
            [
              [318, 142, 20],
              [310, 104, 15],
              [338, 78, 6],
            ],
            [
              [356, 164, 19],
              [394, 144, 14],
              [396, 104, 6],
            ],
          ],
          "#f0dcb0",
          COAL,
          6,
        ) +
        dancers
          .map(
            ({ torch: [x, y] }) =>
              limb(
                [
                  [x + 8, y + 46, 9],
                  [x - 4, y - 14, 11],
                ],
                "#e8b050",
              ) + blaze(x - 5, y - 4, 0.42),
          )
          .join("") +
        painted(dancers) +
        [
          [150, 176, -34],
          [196, 150, -14],
          [246, 172, 12],
          [106, 206, -48],
        ]
          .map(([x, y, turn]) =>
            placed(
              x,
              y,
              1,
              turn,
              limb(
                [
                  [0, 0, 8],
                  [0, -120, 7],
                ],
                COAL,
              ) +
                fill("M-15-98 0-116 15-98V-136L0-118-15-136Z", "#c2401c") +
                oval(0, 2, 12, 9, "#a4281a"),
            ),
          )
          .join(""),
    ) +
    fineLines(
      lined(dancers) +
        fur(6, 40, 200, 100, 90, 130, 4, 18, 4, ["#2a0f08", "#c8703c"]) +
        oval(350, 200, 9, 7, "#f0dcb0") +
        dots([[352, 200]], 5, COAL) +
        oval(384, 244, 6, 8, COAL) +
        stroke("M150 184V214M196 158V194M246 180V206", 6, "#a4281a"),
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
