import { ground } from "../background.mjs";
import { lined, painted } from "../figures.mjs";
import { blaze, stone } from "../fire_and_stones.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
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
import { bulk, farHerd, grass, hairs, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const familyInCave = () => {
  const sitter = (x, y, size, look, skin, light, pelt, hair, arms) =>
    inPose("sitting", { at: [x, y], size, look, skin, light, pelt, hair, arms });
  const reach = [
    [
      [44, -44],
      [84, -52],
    ],
    [
      [48, -28],
      [90, -30],
    ],
  ];
  const people = [
    sitter(98, 310, 0.8, 1, BLOOD, RUST, COAL, "long", reach),
    sitter(386, 310, 0.8, -1, COAL, HIDE, RED_OCHRE, "bun", reach),
    sitter(190, 334, 0.5, 1, COAL, HIDE, CREAM, "short", reach.slice(0, 1)),
  ];
  const cave =
    "M20 396C4 300 24 190 78 126L98 188 122 92C146 72 170 58 194 52L216 134 242 42C276 32 312 32 340 38L362 116 390 50C424 62 446 78 464 98L482 160 502 130C550 170 590 200 620 210V396Z";
  const bear = [
    [
      [482, 306, 48],
      [522, 292, 58],
      [558, 302, 44],
    ],
    [
      [556, 296, 38],
      [580, 296, 32],
      [604, 310, 18],
    ],
    [
      [574, 278, 13],
      [576, 272, 12],
    ],
    [
      [474, 314, 30],
      [470, 366, 20],
    ],
    [
      [496, 318, 27],
      [502, 370, 19],
    ],
    [
      [544, 316, 28],
      [538, 368, 19],
    ],
    [
      [562, 314, 27],
      [572, 366, 19],
    ],
  ];
  return (
    farHerd(
      [
        ["bison", 60, 60, 0.4],
        ["stag", 540, 70, 0.24, -1],
      ],
      CLAY,
      0.5,
    ) +
    hand(30, 160, 0.5, -10, OCHRE) +
    pigment(
      patch(
        cave,
        OCHRE,
        spray(270, 320, 270, 220, STRAW, 0.95) +
          spray(560, 260, 110, 130, CREAM, 0.8) +
          spray(60, 200, 90, 160, HIDE, 0.8) +
          spray(300, 40, 280, 60, HIDE, 0.7),
      ) +
        within(fill(cave, COAL), fill("M-10 368C120 354 300 374 620 358V420H-10Z", EARTH)) +
        placed(-42, 0, 1, 0, bulk(bear, SOOT, { light: EARTH, shade: COAL })) +
        painted(people) +
        [
          [226, 382, 16],
          [254, 390, 17],
          [288, 388, 17],
          [316, 380, 15],
        ]
          .map(([x, y, r]) => stone(x, y, r + 3, r, SOOT, BONE))
          .join("") +
        blaze(272, 374, 1.12),
    ) +
    fineLines(
      lined(people) +
        dots([[546, 292]], 3.4, CREAM) +
        farHerd(
          [
            ["bison", 300, 100, 0.62],
            ["stag", 176, 140, 0.26],
          ],
          RED_OCHRE,
          0.9,
        ) +
        hand(430, 150, 0.6, 8, BLOOD) +
        hand(80, 230, 0.44, -8, BLOOD),
    )
  );
};

const overhangCamp = () => {
  const rock =
    "M-10-10H610V96C540 118 470 104 410 122 330 146 260 168 214 216 170 262 176 330 150 420H-10Z";
  const screen = "M330 178 500 166 566 388H258Z";
  const looker = (x, y, look, skin, pelt, hair) =>
    inPose("standing", {
      at: [x, y],
      size: 0.58,
      look,
      skin,
      light: HIDE,
      pelt,
      hair,
      arms: [
        [
          [40, -44],
          [66, -84],
        ],
        [
          [30, -30],
          [52, -10],
        ],
      ],
    });
  const people = [
    looker(214, 316, 1, COAL, OCHRE, "bun"),
    looker(578, 316, -1, BLOOD, COAL, "long"),
  ];
  return (
    spray(400, 280, 260, 170, "#c8a888", 0.55) +
    pigment(
      patch(
        "M214 216C170 262 176 330 150 420H610V96C540 118 330 146 214 216Z",
        BONE,
        spray(380, 170, 280, 60, EARTH, 0.95),
      ) +
        patch(
          rock,
          HIDE,
          spray(120, 60, 280, 70, CLAY, 0.9) +
            spray(460, 116, 220, 34, COAL, 0.85) +
            spray(170, 330, 60, 170, COAL, 0.85) +
            spray(20, 340, 90, 90, RUST, 0.6),
        ) +
        ground(396, EARTH) +
        patch(
          screen,
          OCHRE,
          spray(360, 230, 90, 80, STRAW, 0.95) + spray(500, 370, 140, 60, EARTH, 0.85),
        ) +
        limbs(
          [
            [
              [326, 160, 13],
              [254, 396, 15],
            ],
            [
              [382, 156, 13],
              [346, 396, 14],
            ],
            [
              [444, 152, 13],
              [462, 396, 14],
            ],
            [
              [504, 150, 13],
              [574, 396, 15],
            ],
          ],
          SOOT,
        ) +
        patch("M366 392C364 330 380 290 404 284 428 290 446 330 446 392Z", COAL) +
        painted(people),
    ) +
    fineLines(
      lined(people) +
        stroke("M308 226H532M290 288H372M434 288H548M270 350H364M448 350H562", 6, BLOOD) +
        stroke(
          "M20 60C120 48 200 70 300 56M340 82C420 72 500 84 580 66M10 130C70 120 130 136 190 124M20 220C60 210 90 224 130 214M10 310C50 300 80 316 116 306",
          6,
          SOOT,
        ) +
        farHerd(
          [
            ["stag", 110, 180, 0.34],
            ["bison", 62, 268, 0.48],
            ["stag", 240, 108, 0.24],
          ],
          CREAM,
          0.7,
        ) +
        hand(454, 48, 0.5, 8, STRAW),
    )
  );
};

const sleepersUnderSky = () => {
  const guard = inPose("standing", {
    at: [70, 172],
    size: 0.92,
    look: 1,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "long",
    arms: [
      [
        [30, -40],
        [44, -70],
      ],
      [
        [34, -30],
        [48, -20],
      ],
    ],
  });
  const sky = "M-10-10H610V218C500 228 420 208 300 220S90 212-10 224Z";
  const sleeper = (x, y, size, colour, light, skin) => {
    const body = [
      [
        [-74, 2, 46],
        [-20, -10, 72],
        [50, 2, 58],
        [112, 14, 36],
      ],
    ];
    return {
      paint: placed(
        x,
        y,
        size,
        0,
        limb(
          [
            [-118, 12, 46],
            [-146, 18, 34],
            [-158, 34, 18],
          ],
          COAL,
        ) +
          shaded(oval(-104, 8, 25, 23, skin), spray(-96, 14, 20, 16, STRAW, 0.6)) +
          limb(
            [
              [116, 22, 20],
              [140, 18, 16],
            ],
            skin,
          ) +
          bulk(body, colour, { light, shade: SOOT }),
      ),
      lines: placed(
        x,
        y,
        size,
        0,
        hairs(body, 5, 34, [16, 7], [COAL, CREAM]) + stroke("M-112 10-102 13", 4, COAL),
      ),
    };
  };
  const sleepers = [
    sleeper(330, 246, 0.8, HIDE, CLAY, RUST),
    sleeper(210, 306, 1, CREAM, CHALK, BLOOD),
    sleeper(420, 362, 1.12, RED_OCHRE, RUST, HIDE),
  ];
  const tree = [
    [
      [512, 226, 38],
      [506, 160, 24],
      [500, 110, 18],
    ],
    [
      [504, 150, 17],
      [462, 100, 12],
      [452, 58, 7],
    ],
    [
      [474, 112, 9],
      [440, 100, 5],
    ],
    [
      [502, 118, 14],
      [524, 68, 10],
      [516, 24, 5],
    ],
    [
      [520, 76, 9],
      [552, 48, 5],
    ],
    [
      [508, 170, 14],
      [560, 122, 10],
      [584, 82, 5],
    ],
  ];
  return (
    pigment(
      patch(sky, COAL, spray(300, 230, 330, 70, EARTH, 0.95)) +
        limbs(tree, CLAY) +
        shaded(oval(286, 70, 40, 40, CREAM), "") +
        oval(306, 60, 34, 34, COAL) +
        limb(
          [
            [116, 14, 12],
            [118, 298, 12],
          ],
          STRAW,
        ) +
        guard.paint +
        painted(sleepers) +
        ground(400, HIDE),
    ) +
    fineLines(
      guard.lines +
        lined(sleepers) +
        dots(
          [
            [172, 40],
            [214, 120],
            [150, 160],
            [236, 178],
            [372, 34],
            [402, 130],
            [350, 160],
            [30, 30],
            [580, 24],
            [410, 76],
            [560, 190],
            [300, 140],
            [192, 82],
          ],
          5.5,
          CHALK,
        ) +
        dots(
          [
            [340, 100],
            [260, 26],
            [430, 20],
            [150, 100],
            [380, 190],
            [20, 190],
            [590, 150],
          ],
          3.4,
          STRAW,
        ) +
        grass(5, 402, SOOT),
    )
  );
};

export const TECHS = {
  "Cave Settling": { seed: 202, draw: familyInCave },
  "Rock Shelters": { seed: 203, draw: overhangCamp },
  "Life on Ground": { seed: 204, draw: sleepersUnderSky },
};
