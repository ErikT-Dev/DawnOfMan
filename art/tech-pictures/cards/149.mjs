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
import { farHerd, fist, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const torchInTheCave = () => {
  const holder = fist({
    at: [322, 316],
    size: 1.04,
    flip: -1,
    skin: RUST,
    light: STRAW,
    shade: BLOOD,
    elbow: [-260, 84],
  });
  const moth = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      patch(
        "M0 2C-10-20-36-26-34-4-32 12-10 14 0 6 10 14 32 12 34-4 36-26 10-20 0 2Z",
        CREAM,
        spray(-16, -8, 14, 10, CHALK, 1) + spray(18, 0, 14, 12, CLAY, 1),
      ) +
        limb(
          [
            [0, -8, 7],
            [0, 14, 6],
          ],
          SOOT,
        ),
    );
  return (
    spray(322, 130, 330, 230, "#c98a2e", 1) +
    hand(556, 60, 0.6, 14, STRAW) +
    hand(50, 366, 0.56, -10, OCHRE) +
    farHerd([["stag", 118, 236, 0.5]], COAL, 0.7) +
    farHerd([["bison", 116, 92, 1.3]], BLOOD, 0.8) +
    pigment(
      limb(
        [
          [322, 200, 32],
          [322, 430, 28],
        ],
        HIDE,
      ) +
        spray(314, 300, 10, 120, CLAY, 1) +
        patch(
          "M286 146H358L348 236H296Z",
          BONE,
          spray(306, 180, 24, 40, CHALK, 1) + spray(350, 220, 26, 40, CLAY, 1),
        ) +
        blaze(296, 158, 0.84) +
        blaze(352, 158, 0.8) +
        blaze(322, 166, 1.42) +
        holder.paint +
        moth(448, 78, 24) +
        moth(214, 52, -24) +
        moth(490, 180, -12),
    ) +
    fineLines(
      holder.lines +
        stroke("M290 174 354 190M292 196 350 212M294 216 348 230", 6, HIDE) +
        dots(
          [
            [268, 40],
            [380, 34],
            [404, 110],
            [246, 120],
            [416, 60],
            [262, 84],
            [390, 146],
          ],
          5,
          STRAW,
        ),
    )
  );
};

const bowAndSpindle = () => {
  const presser = fist({
    at: [250, 62],
    size: 0.92,
    turn: 24,
    skin: COAL,
    light: HIDE,
    elbow: [-230, -30],
  });
  const puller = fist({
    at: [496, 170],
    size: 0.94,
    flip: -1,
    turn: -28,
    skin: COAL,
    light: HIDE,
    elbow: [-200, -40],
  });
  return (
    spray(280, 220, 320, 200, "#f6dc9a", 0.8) +
    hand(44, 180, 0.5, -10, BLOOD) +
    farHerd([["stag", 392, 62, 0.24, -1]]) +
    softly(
      [
        [
          [286, 326, 10],
          [330, 270, 18],
          [312, 210, 22],
          [350, 150, 26],
          [334, 90, 30],
          [374, 20, 34],
        ],
      ],
      CHALK,
      2,
    ) +
    pigment(
      patch("M-10 384C150 376 440 376 610 386V420H-10Z", HIDE) +
        patch(
          "M76 336 450 326 476 366 90 378Z",
          BLOOD,
          spray(230, 336, 160, 14, RUST, 1) + spray(340, 374, 180, 18, SOOT, 0.9),
        ) +
        [150, 200, 366, 410].map((x) => oval(x, 344, 15, 7, COAL)).join("") +
        shaded(
          oval(258, 342, 40, 12, COAL),
          spray(258, 340, 34, 12, BRIGHT, 1) + spray(258, 340, 16, 7, CHALK, 1),
        ) +
        shaded(
          limb(
            [
              [250, 86, 25],
              [258, 326, 23],
              [258, 344, 13],
            ],
            HIDE,
          ),
          spray(248, 210, 8, 130, CLAY, 1),
        ) +
        limb(
          [
            [66, 234, 16],
            [150, 296, 21],
            [270, 312, 23],
            [400, 266, 21],
            [496, 172, 17],
          ],
          RUST,
        ) +
        limb(
          [
            [70, 234, 9],
            [498, 176, 9],
          ],
          CREAM,
        ) +
        limbs(
          [
            [
              [238, 200, 8],
              [272, 212, 8],
            ],
            [
              [238, 214, 8],
              [274, 224, 8],
            ],
            [
              [240, 188, 8],
              [270, 198, 8],
            ],
          ],
          CREAM,
        ) +
        patch(
          "M206 84C222 72 286 72 300 86 296 106 276 112 252 112S210 106 206 84Z",
          "#8d8073",
          spray(232, 84, 30, 14, CHALK, 1),
        ) +
        presser.paint +
        puller.paint,
    ) +
    fineLines(
      presser.lines +
        puller.lines +
        strokes(
          [
            [120, 268, 8, 14],
            [150, 284, 6, 15],
            [180, 294, 4, 16],
            [330, 290, 6, 15],
            [360, 278, 8, 14],
            [390, 262, 8, 14],
          ],
          6,
          STRAW,
        ) +
        dots(
          [
            [222, 322],
            [294, 320],
            [210, 306],
            [306, 304],
            [236, 304],
            [282, 298],
          ],
          5,
          RED_OCHRE,
        ) +
        oval(540, 368, 42, 18, SOOT) +
        strokes(
          [
            [506, 366, 16, -10],
            [526, 360, 18, -6],
            [550, 356, 16, 8],
            [514, 376, 20, 4],
            [540, 372, 20, -4],
            [558, 372, 14, 6],
          ],
          4,
          STRAW,
        ),
    )
  );
};

const fireOnStackedLogs = () => {
  const row = (y, half, colour) =>
    shaded(
      limb(
        [
          [300 - half, y, 31],
          [300 + half, y, 31],
        ],
        colour,
      ),
      spray(300, y - 10, half, 10, RUST, 1),
    );
  const ends = (y, half) =>
    [-half * 0.76, -half * 0.26, half * 0.26, half * 0.76]
      .map(
        (dx) =>
          shaded(oval(300 + dx, y, 20, 17, OCHRE), spray(294 + dx, y - 5, 16, 11, CHALK, 1)) +
          oval(300 + dx, y, 7, 6, HIDE),
      )
      .join("");
  const reveller = (x, y, size, look, skin, pelt, pose) =>
    inPose(pose, {
      at: [x, y],
      size,
      look,
      skin,
      light: skin === COAL ? HIDE : CHALK,
      shade: SOOT,
      pelt,
      hair: "long",
      arms: [
        [
          [-20, -104],
          [-34, -150],
        ],
        [
          [34, -106],
          [54, -150],
        ],
      ],
    });
  const people = [
    reveller(56, 308, 0.56, 1, COAL, CREAM, "running"),
    reveller(132, 326, 0.44, 1, STRAW, BLOOD, "standing"),
    reveller(544, 308, 0.56, -1, COAL, CREAM, "running"),
    reveller(470, 326, 0.44, -1, STRAW, BLOOD, "standing"),
  ];
  return (
    spray(300, 160, 400, 260, "#c98a2e", 1) +
    pigment(
      patch("M-10 378C150 366 440 368 610 380V420H-10Z", SOOT) +
        blaze(216, 250, 1.3) +
        blaze(384, 250, 1.3) +
        blaze(300, 252, 1.96) +
        blaze(256, 256, 1.1) +
        blaze(346, 256, 1.1) +
        ends(250, 92) +
        row(278, 104, SOOT) +
        ends(308, 104) +
        row(338, 116, SOOT) +
        ends(368, 116) +
        painted(people),
    ) +
    fineLines(
      lined(people) +
        dots(
          [
            [140, 60],
            [180, 110],
            [120, 140],
            [220, 40],
            [90, 90],
            [460, 60],
            [420, 110],
            [480, 140],
            [380, 40],
            [510, 90],
            [60, 40],
            [540, 40],
            [160, 180],
            [440, 180],
            [250, 20],
            [350, 18],
            [40, 130],
            [560, 150],
          ],
          5,
          STRAW,
        ) +
        strokes(
          [
            [200, 74, 4, -14],
            [402, 74, -4, -14],
            [110, 110, -6, -12],
            [492, 108, 6, -12],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [60, 398],
            [180, 396],
            [300, 402],
            [420, 396],
            [540, 398],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  Torch: { seed: 444, draw: torchInTheCave },
  "Bow Drill": { seed: 445, draw: bowAndSpindle },
  Bonfire: { seed: 446, draw: fireOnStackedLogs },
};
