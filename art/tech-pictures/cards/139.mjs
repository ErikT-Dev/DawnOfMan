import { aurochs, stagAt } from "../background.mjs";
import { face, lined, painted } from "../figures.mjs";
import {
  H,
  dots,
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
import { bulk, farHerd, fist, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb } from "../shapes.mjs";

const judgesAround = () => {
  const judge = (x, y, robe, light, skin, trim) => {
    const { paint, lines } = face({
      at: [x, y],
      size: 0.84,
      isFront: true,
      skin,
      light: STRAW,
      hair: "long",
      hairColour: CREAM,
      mark: skin,
    });
    return {
      paint:
        bulk(
          [
            [
              [x, y + 52, 58],
              [x, y + 86, 92],
              [x, y + 116, 96],
            ],
          ],
          robe,
          { light, shade: SOOT },
        ) +
        limb(
          [
            [x, y + 44, 13],
            [x, y + 128, 15],
          ],
          trim,
        ) +
        paint +
        patch(
          `M${x - 19} ${y + 15}C${x - 10} ${y + 20} ${x + 10} ${y + 20} ${x + 19} ${y + 15}C${x + 20} ${y + 40} ${x + 8} ${y + 54} ${x} ${y + 60}C${x - 8} ${y + 54} ${x - 20} ${y + 40} ${x - 19} ${y + 15}Z`,
          CREAM,
          spray(x - 4, y + 24, 14, 16, CHALK, 1),
        ),
      lines: `${lines}${stroke(`M${x - 7} ${y + 21}H${x + 7}`, 4, BLOOD)}`,
    };
  };
  const judges = [
    judge(222, 62, COAL, HIDE, RUST, BRIGHT),
    judge(378, 62, COAL, HIDE, RUST, BRIGHT),
    judge(300, 48, BLOOD, RUST, HIDE, CREAM),
    judge(132, 116, BLOOD, RUST, HIDE, CREAM),
    judge(468, 116, BLOOD, RUST, HIDE, CREAM),
    judge(58, 204, COAL, HIDE, RUST, BRIGHT),
    judge(542, 204, COAL, HIDE, RUST, BRIGHT),
  ];
  const accused = inPose("front", {
    at: [284, 306],
    size: 0.62,
    skin: HIDE,
    light: STRAW,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [-38, -44],
        [-10, -14],
      ],
      [
        [38, -44],
        [10, -14],
      ],
    ],
  });
  const guard = inPose("standing", {
    at: [392, 298],
    size: 0.68,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [24, -44],
        [46, -50],
      ],
      [
        [28, -52],
        [40, -84],
      ],
    ],
  });
  return (
    spray(300, 330, 260, 90, "#f0dcae", 0.6) +
    hand(38, 44, 0.44, -10, BLOOD) +
    hand(562, 44, 0.44, 10, BLOOD, -1) +
    pigment(
      painted(judges) +
        patch(
          "M-10 306C40 306 96 300 112 292 126 244 170 214 220 194 270 180 330 180 380 194 430 214 474 244 488 292 504 300 560 306 610 306V352C540 352 470 340 440 322 424 270 370 234 300 232S176 270 160 322C130 340 60 352-10 352Z",
          HIDE,
          spray(300, 190, 150, 20, CLAY, 1) +
            spray(50, 312, 80, 16, CLAY, 1) +
            spray(550, 312, 80, 16, CLAY, 1),
        ) +
        patch(
          "M120 420C130 366 200 340 300 340S470 366 480 420Z",
          RED_OCHRE,
          spray(270, 356, 130, 24, RUST, 1),
        ) +
        limb(
          [
            [364, 396, 8],
            [366, 186, 8],
          ],
          SOOT,
        ) +
        accused.paint +
        guard.paint +
        shaded(oval(366, 184, 11, 11, BRIGHT)),
    ) +
    fineLines(
      lined(judges) +
        accused.lines +
        guard.lines +
        strokes(
          [
            [272, 296, 24, 4],
            [272, 304, 24, 4],
          ],
          6,
          RED_OCHRE,
        ) +
        dots(
          [
            [172, 290],
            [184, 268],
            [204, 248],
            [230, 228],
            [262, 214],
            [300, 208],
            [338, 214],
            [370, 228],
            [416, 268],
            [428, 290],
            [30, 330],
            [70, 328],
            [530, 328],
            [570, 330],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const sealRolledOverClay = () => {
  const roller = fist({
    at: [482, 224],
    size: 0.96,
    flip: -1,
    turn: 6,
    skin: COAL,
    light: EARTH,
    shade: COAL,
    elbow: [-230, 70],
  });
  const pressed = [
    [126, 210],
    [238, 206],
    [346, 212],
  ];
  return (
    spray(290, 190, 330, 210, "#c2562f", 0.6) +
    hand(560, 48, 0.5, 10, OCHRE) +
    farHerd([["stag", 470, 44, 0.22, -1]], CLAY, 0.55) +
    pigment(
      patch("M-10 384C150 374 440 376 610 386V420H-10Z", SOOT) +
        patch(
          "M46 74C150 44 330 40 438 66 462 130 464 270 442 340 330 368 150 370 44 344 18 270 18 150 46 74Z",
          STRAW,
          spray(170, 110, 200, 80, CHALK, 1) + spray(300, 350, 230, 60, CLAY, 0.9),
        ) +
        patch(
          "M30 146C150 134 330 132 456 142L458 280C330 290 150 292 26 280Z",
          CLAY,
          spray(200, 160, 220, 30, HIDE, 0.8) + spray(220, 280, 240, 30, STRAW, 0.8),
        ) +
        pressed
          .map(([x, y], k) =>
            k === 1 ? stagAt(x, y + 8, 0.52, SOOT) : aurochs(x, y + 6, 1.32, SOOT),
          )
          .join("") +
        patch(
          "M424 122H488V300H424Z",
          BLOOD,
          spray(440, 160, 18, 80, RUST, 1) + spray(486, 240, 20, 90, SOOT, 0.9),
        ) +
        shaded(oval(456, 122, 32, 12, RUST), spray(448, 118, 22, 8, STRAW, 1)) +
        limb(
          [
            [456, 116, 13],
            [456, 84, 11],
          ],
          BRIGHT,
        ) +
        roller.paint +
        [
          [70, 388, 34, 15, CLAY],
          [140, 396, 26, 13, STRAW],
          [520, 392, 32, 14, CLAY],
        ]
          .map(([x, y, rx, ry, colour]) =>
            shaded(oval(x, y, rx, ry, colour), spray(x - 8, y - 6, rx, ry, CHALK, 0.8)),
          )
          .join(""),
    ) +
    fineLines(
      roller.lines +
        strokes(
          Array.from({ length: 13 }, (unused, k) => [
            44 + k * 30,
            132 - Math.sin(k / 4) * 3,
            12,
            0,
          ]),
          6,
          HIDE,
        ) +
        strokes(
          Array.from({ length: 13 }, (unused, k) => [
            40 + k * 30,
            298 + Math.sin(k / 4) * 3,
            12,
            0,
          ]),
          6,
          HIDE,
        ) +
        [
          [96, 92],
          [180, 82],
          [268, 78],
          [352, 84],
        ]
          .map(([x, y]) => oval(x, y, 15, 9, CLAY))
          .join("") +
        dots(
          [
            [438, 160],
            [438, 200],
            [438, 260],
          ],
          5,
          CREAM,
        ),
    )
  );
};

const pillarOfTheKing = () => {
  const carved = { skin: BONE, light: CHALK, shade: HIDE, mark: HIDE, eye: HIDE, hairColour: CLAY };
  const god = inPose("sitting", {
    ...carved,
    at: [344, 164],
    size: 0.72,
    look: -1,
    pelt: OCHRE,
    hair: "bun",
    arms: [
      [
        [30, -40],
        [62, -52],
      ],
      [
        [36, -56],
        [72, -70],
      ],
    ],
  });
  const king = inPose("standing", {
    ...carved,
    at: [250, 154],
    size: 0.56,
    pelt: CLAY,
    hair: "short",
    arms: [
      [
        [34, -70],
        [60, -84],
      ],
      [
        [30, -50],
        [56, -70],
      ],
    ],
  });
  const reader = (x, look, pelt, skin, hair) =>
    inPose("kneeling", {
      at: [x, 316],
      size: 0.82,
      look,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt,
      hair,
      arms: [
        [
          [40, -80],
          [62, -126],
        ],
        [
          [46, -66],
          [78, -108],
        ],
      ],
    });
  const readers = [reader(82, 1, OCHRE, COAL, "bun"), reader(518, -1, CREAM, RED_OCHRE, "short")];
  return (
    spray(300, 190, 300, 200, "#f0dcae", 0.6) +
    hand(48, 48, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 132, 92, 0.26],
      ["stag", 478, 92, 0.26, -1],
    ]) +
    pigment(
      patch("M-10 382C150 372 440 374 610 384V420H-10Z", HIDE) +
        patch("M150 372H450L464 408H136Z", BLOOD, spray(250, 376, 120, 16, RUST, 1)) +
        patch(
          "M174 376C170 270 176 180 184 96 200 28 250 4 300 4S400 28 416 96C424 180 430 270 426 376Z",
          COAL,
          spray(230, 280, 60, 110, "#6d6157", 0.9) + spray(390, 320, 40, 90, EARTH, 0.8),
        ) +
        patch("M322 168H392V232H322Z", CLAY, spray(340, 176, 40, 24, STRAW, 1)) +
        limb(
          [
            [196, 240, 12],
            [404, 240, 12],
          ],
          CLAY,
        ) +
        god.paint +
        king.paint +
        limb(
          [
            [284, 128, 8],
            [306, 62, 8],
          ],
          BRIGHT,
        ) +
        patch("M316 52C314 26 344 26 344 52Z", BRIGHT) +
        painted(readers),
    ) +
    fineLines(
      god.lines +
        king.lines +
        lined(readers) +
        strokes(
          [
            [362, 96, 18, -16],
            [366, 110, 24, -8],
            [368, 124, 24, 0],
            [352, 86, 8, -20],
          ],
          5,
          BRIGHT,
        ) +
        stroke(
          "M200 350 220 334 240 350 260 334 280 350 300 334 320 350 340 334 360 350 380 334 400 350",
          7,
          OCHRE,
        ) +
        dots(
          [
            [200, 256],
            [232, 256],
            [264, 256],
            [296, 256],
            [328, 256],
            [360, 256],
            [392, 256],
          ],
          5,
          STRAW,
        ),
    )
  );
};

export const TECHS = {
  Court: { seed: 416, draw: judgesAround },
  "Clay Tablet": { seed: 417, draw: sealRolledOverClay },
  "Code of Laws": { seed: 418, draw: pillarOfTheKing },
};
