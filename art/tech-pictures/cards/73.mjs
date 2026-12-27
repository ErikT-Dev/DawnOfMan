import { ground } from "../background.mjs";
import { lined, openHand, painted } from "../figures.mjs";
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
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, placed } from "../shapes.mjs";

const potOnTheNose = () => {
  const man = inPose("standing", {
    at: [172, 284],
    size: 0.92,
    skin: COAL,
    light: HIDE,
    pelt: RED_OCHRE,
    hair: "bun",
    mark: CHALK,
    chest: [4, -80],
    head: [8, -140],
    turn: -62,
    arms: [
      [
        [-52, -84],
        [-100, -118],
      ],
      [
        [54, -72],
        [108, -92],
      ],
    ],
    legs: [
      [
        [-26, 62],
        [-34, 122],
        [-10, 130],
      ],
      [
        [30, 56],
        [26, 122],
        [54, 130],
      ],
    ],
  });
  const child = (x, y, skin, pelt) =>
    inPose("sitting", {
      at: [x, y],
      size: 0.78,
      look: -1,
      skin,
      light: STRAW,
      pelt,
      hair: "short",
      arms: [
        [
          [40, -70],
          [66, -112],
        ],
        [
          [36, -36],
          [70, -62],
        ],
      ],
    });
  const children = [child(552, 164, BLOOD, CREAM), child(530, 350, RUST, COAL)];
  const dog = [
    [
      [0, 40, 40],
      [4, 0, 36],
      [0, -34, 34],
    ],
    [
      [0, -40, 28],
      [8, -66, 34],
    ],
    [
      [12, -66, 28],
      [44, -60, 13],
    ],
    [
      [-6, -78, 13],
      [-12, -98, 6],
    ],
    [
      [-12, 44, 24],
      [-22, 74, 15],
      [-6, 92, 12],
    ],
    [
      [12, 44, 24],
      [20, 74, 15],
      [36, 92, 12],
    ],
    [
      [10, -24, 15],
      [40, -14, 12],
      [48, -34, 10],
    ],
    [
      [4, -18, 15],
      [32, 6, 12],
      [48, -8, 10],
    ],
    [
      [-14, 50, 13],
      [-46, 44, 10],
      [-56, 18, 6],
    ],
  ];
  return (
    spray(230, 170, 300, 190, "#f8e4a8", 0.6) +
    hand(48, 56, 0.58, -10, BLOOD) +
    farHerd([
      ["bison", 350, 90, 0.44],
      ["bison", 410, 110, 0.34],
    ]) +
    pigment(
      man.paint +
        placed(
          209,
          122,
          1.12,
          5,
          patch(
            "M-22 0C-58-16-64-54-30-72L-36-90H36L30-72C64-54 58-16 22 0Z",
            RED_OCHRE,
            spray(-24, -46, 30, 34, RUST, 0.95) + spray(30, -10, 40, 30, SOOT, 0.7),
          ),
        ) +
        painted(children) +
        placed(362, 292, 1.12, 0, bulk(dog, SOOT, { light: HIDE, shade: COAL })) +
        ground(402, EARTH),
    ) +
    fineLines(
      man.lines +
        placed(
          209,
          122,
          1.12,
          5,
          stroke("M-46-40-31-54-16-40 0-54 16-40 31-54 46-40", 7, CREAM) +
            dots(
              [
                [-24, -22],
                [0, -18],
                [24, -22],
              ],
              5,
              CREAM,
            ),
        ) +
        lined(children) +
        [
          [523, 71],
          [501, 257],
        ]
          .map(([x, y]) => oval(x, y, 7, 8, COAL))
          .join("") +
        dots([[378, 216]], 4, CREAM) +
        stroke("M346 250H380M348 262H382", 6, CREAM) +
        stroke(
          "M318 398C330 390 330 390 340 398M298 62C314 76 316 102 302 118M122 62C106 76 104 100 116 116M474 84 456 72M470 106 450 104M452 256 436 246M448 276 428 276",
          6,
          BLOOD,
        ),
    )
  );
};

const chasedByABird = () => {
  const hunter = inPose("running", {
    at: [212, 246],
    size: 1.12,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "long",
    mark: CHALK,
    turn: -6,
    arms: [
      [
        [64, -104],
        [92, -158],
      ],
      [
        [-34, -92],
        [-52, -146],
      ],
    ],
  });
  const mocker = (x, look, pelt) =>
    inPose("sitting", {
      at: [x, 334],
      size: 0.68,
      look,
      skin: STRAW,
      light: CHALK,
      pelt,
      hair: "bun",
      chest: [24, -64],
      head: [54, -108],
      turn: 20,
      mark: BLOOD,
      arms: [
        [
          [40, -24],
          [30, -6],
        ],
        [
          [34, -26],
          [44, -2],
        ],
      ],
    });
  const mockers = [mocker(404, 1, COAL), mocker(566, -1, CREAM)];
  const bird =
    "M-34 2C-20-22 8-26 20-14 24-28 44-28 46-14L62-8 46-3C42 18 12 28-10 18L-46 24-34 10-52 4Z";
  return (
    spray(260, 180, 320, 200, "#c2662f", 0.5) +
    hand(48, 50, 0.54, -10, STRAW) +
    farHerd(
      [
        ["stag", 540, 60, 0.26, -1],
        ["stag", 484, 44, 0.2, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      hunter.paint +
        placed(
          398,
          116,
          1.45,
          6,
          fill("M42-22 72-10 42-2Z", OCHRE) +
            patch(bird, CHALK, spray(-10, 20, 40, 16, OCHRE, 0.9)) +
            stroke("M6 18V34M-6 18V32", 4, OCHRE) +
            fill("M-26-2C-8-18 14-8 12 8-6 16-22 12-26-2Z", HIDE),
          -1,
        ) +
        painted(mockers) +
        limb(
          [
            [30, 394, 10],
            [250, 380, 10],
          ],
          STRAW,
        ) +
        fill("M32 380-16 398 34 406Z", CREAM) +
        ground(406, SOOT),
    ) +
    fineLines(
      hunter.lines +
        lined(mockers) +
        dots([[350, 97]], 5, COAL) +
        strokes(
          [
            [316, 82, -22, -10],
            [308, 114, -26, 0],
            [318, 142, -20, 12],
            [474, 100, 28, -8],
            [478, 126, 32, 0],
            [470, 148, 28, 10],
          ],
          7,
          CREAM,
        ) +
        [
          [446, 270],
          [524, 270],
        ]
          .map(([x, y]) => oval(x, y, 6, 7, COAL))
          .join("") +
        strokes(
          [
            [64, 88, -6, 18],
            [40, 128, -6, 18],
            [100, 52, -4, 16],
          ],
          8,
          CHALK,
        ) +
        strokes(
          [
            [462, 220, -6, -18],
            [486, 214, 0, -20],
            [510, 220, 8, -18],
          ],
          7,
          OCHRE,
        ),
    )
  );
};

const tossedChild = () => {
  const child = inPose("front", {
    at: [300, 220],
    size: 1.06,
    skin: COAL,
    light: HIDE,
    pelt: RED_OCHRE,
    hair: "short",
    mark: CHALK,
    arms: [
      [
        [-52, -98],
        [-98, -134],
      ],
      [
        [52, -98],
        [98, -134],
      ],
    ],
    legs: [
      [
        [-54, 22],
        [-92, 62],
        [-116, 64],
      ],
      [
        [54, 22],
        [92, 62],
        [116, 64],
      ],
    ],
  });
  const hands = [
    openHand({ at: [132, 384], size: 1.08, turn: 16, flip: -1, skin: RUST, light: STRAW }),
    openHand({ at: [468, 384], size: 1.08, turn: -16, skin: RUST, light: STRAW }),
  ];
  return (
    spray(300, 150, 310, 210, "#b8864e", 0.7) +
    farHerd(
      [
        ["stag", 56, 90, 0.24],
        ["stag", 546, 90, 0.24, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      shaded(
        oval(300, 180, 186, 172, OCHRE),
        spray(270, 130, 140, 120, STRAW, 0.95) + spray(330, 340, 180, 60, HIDE, 0.8),
      ) +
        painted(hands) +
        child.paint +
        strokes(
          around(14, 300, 180, 208, 194, Math.PI * 0.88, Math.PI * 2.12).map(([x, y]) => [
            x,
            y,
            (x - 300) * 0.14,
            (y - 180) * 0.14,
          ]),
          10,
          OCHRE,
        ),
    ) +
    fineLines(
      lined(hands) +
        child.lines +
        fill("M284 86C294 92 306 92 316 86 314 106 286 106 284 86Z", BLOOD) +
        dots(around(16, 300, 180, 160, 146), 5, BLOOD) +
        strokes(
          [
            [262, 312, -6, 26],
            [300, 306, 0, 30],
            [338, 312, 6, 26],
          ],
          8,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  Amusement: { seed: 214, draw: potOnTheNose },
  "Sense of Humor": { seed: 215, draw: chasedByABird },
  Joy: { seed: 216, draw: tossedChild },
};
