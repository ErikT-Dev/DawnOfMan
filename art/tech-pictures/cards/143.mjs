import { face, lined, painted, person } from "../figures.mjs";
import {
  dots,
  faded,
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
import { farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const ropedOnTheStage = () => {
  const captive = (x, skin, pelt, hair) =>
    inPose("standing", {
      at: [x, 148],
      size: 0.7,
      skin,
      light: STRAW,
      shade: BLOOD,
      pelt,
      hair,
      chest: [10, -78],
      head: [32, -136],
      arms: [
        [
          [-2, -36],
          [30, -20],
        ],
        [
          [24, -36],
          [44, -22],
        ],
      ],
    });
  const captives = [
    captive(146, CLAY, CREAM, "long"),
    captive(290, RED_OCHRE, BONE, "short"),
    captive(434, CLAY, CREAM, "bun"),
  ];
  const bidder = (x, y, look, skin, robe, hair) => {
    const head = face({
      at: [x, y],
      size: 1.12,
      look,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      hair,
    });
    return {
      paint:
        patch(
          `M${x - 58} 420C${x - 60} ${y + 40} ${x - 30} ${y + 30} ${x} ${y + 30}S${x + 60} ${y + 40} ${x + 58} 420Z`,
          robe,
          spray(x - 14, y + 50, 40, 30, CHALK, 0.6),
        ) + head.paint,
      lines: head.lines,
    };
  };
  const crowd = [
    bidder(62, 332, 1, RUST, CREAM, "short"),
    bidder(186, 346, 1, CLAY, BLOOD, "bun"),
    bidder(424, 346, -1, RUST, OCHRE, "short"),
    bidder(546, 332, -1, CLAY, CREAM, "long"),
  ];
  return (
    spray(290, 120, 320, 160, "#c98a2e", 0.6) +
    hand(560, 44, 0.46, 10, OCHRE) +
    farHerd([["stag", 48, 60, 0.24]], CLAY, 0.6) +
    pigment(
      painted(captives) +
        patch("M44 240H556V276H44Z", OCHRE, spray(260, 244, 240, 16, CHALK, 0.8)) +
        patch("M70 276H530V420H70Z", SOOT) +
        limbs(
          [
            [
              [96, 276, 24],
              [96, 410, 24],
            ],
            [
              [504, 276, 24],
              [504, 410, 24],
            ],
          ],
          HIDE,
        ) +
        limb(
          [
            [306, 420, 38],
            [308, 366, 30],
            [300, 322, 21],
          ],
          RUST,
        ) +
        limb(
          [
            [300, 322, 17],
            [282, 290, 11],
          ],
          RUST,
        ) +
        limb(
          [
            [300, 322, 14],
            [306, 296, 10],
          ],
          RUST,
        ) +
        shaded(oval(296, 282, 20, 19, BRIGHT), spray(290, 276, 16, 14, CHALK, 1)) +
        painted(crowd),
    ) +
    fineLines(
      lined(captives) +
        stroke(
          "M-6 60C60 84 110 88 162 82 210 118 262 112 306 82 356 118 406 112 450 82 500 88 550 78 606 50",
          10,
          STRAW,
        ) +
        strokes(
          Array.from({ length: 14 }, (unused, k) => [20 + k * 42, 74 + (k % 3) * 8, 7, 9]),
          0.01,
          HIDE,
        ) +
        stroke("M168 134h18M312 134h18M456 134h18", 9, STRAW) +
        strokes(
          [
            [290, 392, 34, 4],
            [290, 376, 34, 4],
          ],
          5,
          CREAM,
        ) +
        lined(crowd) +
        dots(
          [
            [70, 258],
            [130, 258],
            [190, 258],
            [250, 258],
            [350, 258],
            [410, 258],
            [470, 258],
            [530, 258],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const blockUpTheSlope = () => {
  const dragger = person({
    size: 1,
    hip: [404, 220],
    chest: [470, 176],
    head: [522, 146],
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "short",
    arms: [
      [
        [498, 204],
        [456, 160],
      ],
      [
        [480, 214],
        [440, 178],
      ],
    ],
    legs: [
      [
        [368, 262],
        [316, 296],
        [334, 312],
      ],
      [
        [454, 236],
        [448, 276],
        [474, 268],
      ],
    ],
  });
  const shadow =
    limbs(
      [
        [
          [130, 96, 48],
          [124, 170, 66],
          [116, 300, 70],
        ],
        [
          [150, 96, 26],
          [196, 70, 20],
          [226, 30, 14],
        ],
      ],
      EARTH,
    ) +
    oval(128, 54, 28, 32, EARTH) +
    stroke("M226 28C270-14 330 10 372 62", 7, EARTH);
  return (
    spray(420, 120, 250, 170, "#f6dc9a", 0.8) +
    hand(558, 44, 0.46, 10, BLOOD) +
    farHerd([["stag", 440, 54, 0.22]]) +
    faded(shadow, 0.62) +
    pigment(
      patch(
        "M-10 410 610 226V420H-10Z",
        BLOOD,
        spray(320, 316, 260, 40, RUST, 1) + spray(420, 410, 260, 50, SOOT, 0.9),
      ) +
        placed(
          194,
          292,
          1,
          -16.5,
          shaded(oval(-70, 62, 19, 18, OCHRE)) +
            shaded(oval(0, 62, 19, 18, OCHRE)) +
            shaded(oval(70, 62, 19, 18, OCHRE)) +
            patch(
              "M-104-94H100L106 44H-108Z",
              BONE,
              spray(-40, -70, 100, 50, CHALK, 1) + spray(60, 40, 110, 50, "#6d6157", 0.9),
            ) +
            limb(
              [
                [-106, -24, 14],
                [104, -24, 14],
              ],
              HIDE,
            ) +
            limb(
              [
                [-2, -94, 14],
                [-2, 44, 14],
              ],
              HIDE,
            ),
        ) +
        dragger.paint +
        limb(
          [
            [290, 238, 13],
            [366, 180, 12],
            [440, 152, 12],
            [482, 166, 12],
          ],
          RUST,
        ),
    ) +
    fineLines(
      dragger.lines +
        strokes(
          [
            [304, 220, 8, 10],
            [326, 204, 8, 10],
            [350, 188, 8, 10],
            [376, 174, 7, 10],
            [404, 162, 5, 11],
          ],
          4,
          HIDE,
        ) +
        dots(
          [
            [126, 316],
            [96, 300],
            [160, 240],
            [230, 224],
            [240, 300],
            [280, 280],
          ],
          5,
          "#6d6157",
        ) +
        strokes(
          [
            [566, 128, 14, -8],
            [566, 150, 18, 0],
            [548, 108, 8, -14],
          ],
          6,
          BLOOD,
        ) +
        strokes(
          [
            [60, 402, 26, -8],
            [200, 386, 30, -9],
            [380, 350, 30, -9],
            [500, 316, 34, -10],
            [540, 356, 30, -8],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const victorAndCaptive = () => {
  const victor = inPose("standing", {
    at: [170, 230],
    size: 1.04,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    legs: [
      [
        [-40, 60],
        [-54, 128],
        [-28, 138],
      ],
      [
        [34, 58],
        [42, 130],
        [68, 138],
      ],
    ],
    arms: [
      [
        [-36, -50],
        [-62, -6],
      ],
      [
        [72, -64],
        [142, -66],
      ],
    ],
  });
  const loser = inPose("kneeling", {
    at: [386, 306],
    size: 0.86,
    skin: RED_OCHRE,
    light: STRAW,
    shade: BLOOD,
    pelt: CREAM,
    hair: "short",
    head: [18, -130],
    arms: [
      [
        [-30, -48],
        [-34, -4],
      ],
      [
        [-34, -44],
        [-44, -2],
      ],
    ],
  });
  const shieldAt = (x, y, r, colour, light, boss) =>
    shaded(oval(x, y, r, r, colour), spray(x - r * 0.4, y - r * 0.4, r, r, light, 1)) +
    shaded(oval(x, y, r * 0.3, r * 0.3, boss)) +
    dots(around(10, x, y, r * 0.7, r * 0.7), 4.4, boss);
  return (
    spray(300, 160, 300, 180, "#f0c080", 0.8) +
    hand(44, 48, 0.46, -10, BLOOD) +
    farHerd([
      ["stag", 470, 64, 0.26, -1],
      ["stag", 548, 84, 0.22, -1],
    ]) +
    pigment(
      patch("M-10 372C150 362 440 364 610 374V420H-10Z", BLOOD) +
        limb(
          [
            [96, 398, 11],
            [104, 20, 10],
          ],
          HIDE,
        ) +
        patch(
          "M104-10C122 12 118 34 104 50 90 34 88 12 104-10Z",
          "#8d8073",
          spray(98, 10, 12, 18, CHALK, 1),
        ) +
        shieldAt(536, 336, 46, OCHRE, CHALK, HIDE) +
        shieldAt(566, 254, 42, CREAM, CHALK, BLOOD) +
        shieldAt(488, 368, 40, HIDE, CLAY, CREAM) +
        loser.paint +
        limbs(
          [
            [
              [386, 168, 20],
              [360, 164, 15],
              [324, 162, 12],
            ],
            [
              [396, 160, 14],
              [360, 156, 13],
              [322, 160, 10],
            ],
          ],
          COAL,
        ) +
        victor.paint +
        patch(
          "M152 82C146 34 184 16 212 30 228 38 232 58 228 70L206 66C196 60 180 72 178 92 170 98 156 96 152 82Z",
          BRIGHT,
          spray(186, 40, 34, 24, CHALK, 1),
        ) +
        patch(
          "M112 118C96 50 132-6 196 0 220 2 236 14 240 28 196 14 158 34 152 70 148 96 138 112 112 118Z",
          RED_OCHRE,
          spray(160, 20, 60, 30, RUST, 1),
        ),
    ) +
    fineLines(
      loser.lines +
        victor.lines +
        strokes(
          [
            [122, 100, 18, 0],
            [116, 74, 22, 6],
            [124, 46, 20, 12],
            [146, 22, 12, 18],
            [176, 10, 6, 18],
            [206, 10, 2, 16],
          ],
          5,
          CREAM,
        ) +
        strokes(
          [
            [342, 294, 26, 8],
            [340, 302, 26, 8],
          ],
          6,
          CHALK,
        ) +
        strokes(
          [
            [430, 160, 16, -12],
            [440, 182, 20, -2],
          ],
          6,
          BLOOD,
        ) +
        dots(
          [
            [230, 392],
            [300, 388],
            [40, 392],
            [420, 394],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  "Slave Market": { seed: 426, draw: ropedOnTheStage },
  Slavery: { seed: 427, draw: blockUpTheSlope },
  "War Capture": { seed: 428, draw: victorAndCaptive },
};
