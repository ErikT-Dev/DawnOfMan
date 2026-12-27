import { ground } from "../background.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { dots, fineLines, hand, oval, pigment, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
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
import { bulk, farHerd, grass, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { posed } from "../small_parts.mjs";

const latticeOnWall = () => {
  const blocks = Array.from({ length: 7 }, (unused, row) =>
    Array.from({ length: 5 }, (none, k) => [
      106 + k * 76 + (row % 2) * 24,
      34 + row * 56,
      68 - ((k + row) % 3) * 8,
    ]),
  ).flat();
  const climber = (x, y, look, skin, pelt) =>
    posed({
      at: [x, y],
      size: 1.35,
      look,
      skin,
      pelt,
      legs: [
        [
          [14, 12],
          [8, 34],
        ],
        [
          [-8, 18],
          [-14, 40],
        ],
      ],
      arms: [
        [
          [18, -44],
          [22, -68],
        ],
        [
          [-8, -46],
          [2, -72],
        ],
      ],
    });
  const uprights = [96, 206, 316, 426];
  const levels = [112, 218, 324];
  return (
    spray(270, 210, 300, 210, "#f8e4a8", 0.5) +
    hand(556, 60, 0.58, 10, BLOOD) +
    farHerd([["stag", 556, 170, 0.26, -1]]) +
    pigment(
      blocks
        .map(([x, y, w], k) =>
          bulk(
            [
              [
                [x, y, 44],
                [x + w - 24, y, 44],
              ],
            ],
            k % 3 ? SOOT : EARTH,
            { light: HIDE, shade: COAL },
          ),
        )
        .join("") +
        limbs(
          [
            [
              [96, 324, 12],
              [206, 218, 12],
            ],
            [
              [316, 112, 12],
              [426, 218, 12],
            ],
            [
              [316, 324, 12],
              [426, 396, 12],
            ],
          ],
          CLAY,
        ) +
        limbs(
          [
            ...uprights.map((x, k) => [
              [x, 6 + k * 5, 19],
              [x + 4, 200, 18],
              [x, 408, 21],
            ]),
            ...levels.map((y) => [
              [58, y + 2, 17],
              [260, y - 3, 17],
              [470, y + 2, 17],
            ]),
          ],
          CREAM,
        ) +
        climber(150, 168, 1, RUST, COAL) +
        climber(262, 58, 1, RED_OCHRE, STRAW) +
        climber(366, 272, 1, RUST, CREAM) +
        climber(536, 346, -1, COAL, RED_OCHRE) +
        limb(
          [
            [510, 20, 8],
            [512, 280, 8],
          ],
          SOOT,
        ) +
        limb(
          [
            [474, 24, 12],
            [530, 18, 12],
          ],
          EARTH,
        ) +
        patch("M484 176H540L530 224H494Z", RED_OCHRE, spray(500, 190, 16, 24, RUST, 0.9)),
    ) +
    fineLines(
      uprights
        .flatMap((x) =>
          levels.map((y) =>
            stroke(
              `M${x - 13} ${y - 13} ${x + 15} ${y + 11}M${x + 15} ${y - 13} ${x - 13} ${y + 11}`,
              7,
              BLOOD,
            ),
          ),
        )
        .join("") +
        stroke("M486 178 510 146 538 178", 5, SOOT) +
        grass(5, 406, SOOT),
    )
  );
};

const pillarUnderRoof = () => {
  const child = inPose("standing", {
    at: [476, 300],
    size: 0.86,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "bun",
    turn: -18,
    arms: [
      [
        [46, -60],
        [80, -92],
      ],
      [
        [38, -46],
        [74, -58],
      ],
    ],
  });
  const pillar =
    "M176 80H424L418 142C390 158 368 160 360 164L366 398H234L240 164C230 160 208 158 182 142Z";
  const fox = [
    [
      [-46, 0, 34],
      [0, -4, 36],
      [44, -8, 34],
    ],
    [
      [44, -8, 30],
      [74, -24, 30],
      [104, -14, 11],
    ],
    [
      [66, -36, 13],
      [66, -52, 6],
    ],
    [
      [82, -36, 12],
      [86, -52, 6],
    ],
    [
      [-54, -4, 15],
      [-84, -22, 24],
      [-112, -14, 9],
    ],
    [
      [-42, 8, 14],
      [-50, 46, 9],
    ],
    [
      [-22, 8, 13],
      [-18, 46, 9],
    ],
    [
      [30, 8, 13],
      [26, 46, 9],
    ],
    [
      [48, 6, 13],
      [56, 44, 9],
    ],
  ];
  return (
    spray(300, 240, 260, 180, "#d8b088", 0.6) +
    hand(70, 170, 0.66, -10, BLOOD) +
    farHerd([
      ["stag", 120, 260, 0.34],
      ["stag", 60, 280, 0.26],
      ["bison", 540, 160, 0.44, -1],
    ]) +
    pigment(
      patch(
        "M-10-10H610V78C520 92 460 78 380 88S180 80 100 90 20 80-10 86Z",
        SOOT,
        spray(160, 10, 200, 40, HIDE, 0.9) + spray(420, 90, 260, 30, COAL, 0.95),
      ) +
        patch(
          pillar,
          RED_OCHRE,
          spray(258, 270, 40, 170, RUST, 0.95) +
            spray(364, 280, 40, 170, SOOT, 0.85) +
            spray(300, 84, 140, 24, SOOT, 0.7),
        ) +
        placed(298, 252, 0.68, 0, limbs(fox, CHALK)) +
        child.paint +
        ground(400, EARTH),
    ) +
    fineLines(
      child.lines +
        stroke("M194 112H408", 9, CREAM) +
        dots(
          [
            [214, 132],
            [244, 138],
            [274, 140],
            [304, 140],
            [334, 140],
            [364, 138],
            [390, 132],
          ],
          6,
          CREAM,
        ) +
        stroke(
          "M250 330 266 312 282 330 300 312 318 330 334 312 350 330M250 356 266 338 282 356 300 338 318 356 334 338 350 356",
          7,
          CREAM,
        ) +
        dots(
          [
            [250, 196],
            [276, 196],
            [302, 196],
            [328, 196],
            [352, 196],
          ],
          6,
          STRAW,
        ) +
        dots([[354, 236]], 3, COAL) +
        stroke(
          "M120-4 132 30 122 80M300-4 290 36 304 82M470-4 482 40 472 78M132 30 180 40",
          5,
          COAL,
        ) +
        stroke("M330 90 322 112 336 128", 5, SOOT),
    )
  );
};

const greenVeinTunnel = () => {
  const carrier = (x, y, size, pelt) =>
    placed(
      x,
      y,
      size,
      0,
      patch("M-46-74-6-84-12-36-38-40Z", OCHRE, spray(-20, -60, 20, 30, STRAW, 0.9)) +
        [
          [-40, -84],
          [-26, -92],
          [-12, -88],
        ]
          .map(([dx, dy]) => oval(dx, dy, 11, 10, RUST))
          .join("") +
        posed({
          at: [0, 0],
          look: -1,
          skin: CLAY,
          pelt,
          chest: [12, -28],
          head: [22, -46],
          legs: [
            [
              [12, 16],
              [22, 40],
            ],
            [
              [-6, 18],
              [-20, 38],
            ],
          ],
          arms: [
            [
              [22, -8],
              [30, -20],
            ],
          ],
        }),
    );
  const tunnel =
    "M-10 60C120 80 220 130 330 200 420 256 510 276 610 270V420C520 414 430 390 340 338 230 280 110 210-10 196Z";
  const veins = [
    [
      [120, -10, 34],
      [180, 40, 28],
      [260, 66, 34],
      [330, 40, 26],
      [420, 70, 32],
      [500, 100, 24],
      [610, 90, 32],
    ],
    [
      [260, 66, 24],
      [320, 116, 22],
      [390, 172, 12],
    ],
    [
      [500, 100, 22],
      [530, 160, 18],
      [580, 204, 9],
    ],
    [
      [-10, 262, 30],
      [70, 270, 28],
      [160, 316, 32],
      [250, 350, 26],
      [330, 420, 28],
    ],
    [
      [70, 270, 22],
      [50, 340, 18],
      [80, 400, 10],
    ],
  ];
  return (
    spray(300, 300, 330, 180, "#c87848", 0.5) +
    farHerd([["bison", 60, 24, 0.36]]) +
    hand(560, 40, 0.48, 10, BLOOD) +
    pigment(
      bulk(veins, BRIGHT, { light: STRAW, shade: BLOOD }) +
        patch(
          tunnel,
          COAL,
          spray(540, 340, 130, 90, BLOOD, 0.95) + spray(10, 120, 100, 70, EARTH, 0.9),
        ) +
        carrier(80, 142, 1.15, CREAM) +
        carrier(204, 198, 1.2, RED_OCHRE) +
        carrier(330, 262, 1.25, CREAM) +
        placed(
          452,
          336,
          1.3,
          0,
          posed({
            at: [0, 0],
            look: 1,
            skin: CLAY,
            pelt: OCHRE,
            chest: [8, -28],
            head: [14, -46],
            ...{
              legs: [
                [
                  [-8, 18],
                  [-14, 38],
                ],
                [
                  [12, 16],
                  [14, 38],
                ],
              ],
            },
            arms: [
              [
                [24, -40],
                [36, -52],
              ],
              [
                [24, -22],
                [34, -40],
              ],
            ],
          }),
        ) +
        limb(
          [
            [492, 270, 9],
            [520, 300, 9],
          ],
          STRAW,
        ) +
        limb(
          [
            [548, 268, 6],
            [528, 292, 17],
            [500, 320, 6],
          ],
          CHALK,
        ) +
        blaze(566, 402, 1),
    ) +
    fineLines(
      within(
        limbs(veins, COAL),
        dots(
          Array.from({ length: 40 }, (unused, k) => [(k * 97) % 600, (k * 53) % 408]),
          5,
          CHALK,
        ) +
          strokes(
            Array.from({ length: 30 }, (unused, k) => [(k * 71) % 600, (k * 89) % 408, 18, 8]),
            5,
            BLOOD,
          ),
      ) +
        strokes(
          [
            [20, 92, 26, 8],
            [150, 124, 26, 14],
            [270, 192, 24, 14],
            [380, 254, 26, 12],
          ],
          5,
          HIDE,
        ) +
        dots(
          [
            [120, 200],
            [236, 268],
            [380, 336],
            [420, 370],
          ],
          6,
          RUST,
        ),
    )
  );
};

export const TECHS = {
  Scaffolding: { seed: 211, draw: latticeOnWall },
  "Support Column": { seed: 212, draw: pillarUnderRoof },
  "Copper Mine": { seed: 213, draw: greenVeinTunnel },
};
