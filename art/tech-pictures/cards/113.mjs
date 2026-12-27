import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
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
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs } from "../shapes.mjs";

const lockedShields = () => {
  const tones = [
    [BLOOD, RUST, CREAM],
    [BRIGHT, STRAW, SOOT],
    [SOOT, HIDE, OCHRE],
    [BRIGHT, STRAW, SOOT],
    [BLOOD, RUST, CREAM],
  ];
  const shield = ([colour, light], k) => {
    const x = 60 + k * 120;
    return (
      patch(
        `M${x - 57} 116C${x - 20} 106 ${x + 20} 106 ${x + 57} 116L${x + 55} 334C${x + 20} 344 ${x - 20} 344 ${x - 55} 334Z`,
        colour,
        spray(x - 20, 150, 54, 90, light, 0.95) + spray(x + 30, 330, 70, 60, COAL, 0.75),
      ) +
      shaded(
        oval(x, 226, 27, 27, "#a89c8c"),
        spray(x - 8, 214, 24, 20, CHALK, 1) + spray(x + 10, 246, 24, 14, SOOT, 0.7),
      )
    );
  };
  const marks = ([, , mark], k) => {
    const x = 60 + k * 120;
    return (
      stroke(
        `M${x - 40} 150 ${x - 20} 134 ${x} 150 ${x + 20} 134 ${x + 40} 150M${x - 40} 310 ${x - 20} 294 ${x} 310 ${x + 20} 294 ${x + 40} 310`,
        7,
        mark,
      ) + dots(around(10, x, 226, 42, 42), 4.4, mark)
    );
  };
  const soldier = (x, k) =>
    limb(
      [
        [x + 40, 130, 9],
        [x + 42, 56, 9],
      ],
      HIDE,
    ) +
    patch(
      `M${x + 42} 6C${x + 56} 30 ${x + 54} 44 ${x + 42} 62 ${x + 30} 44 ${x + 30} 30 ${x + 42} 6Z`,
      "#5d5248",
      spray(x + 38, 24, 9, 22, BONE, 0.8),
    ) +
    shaded(
      oval(x, 96, 28, 30, k % 2 === 0 ? COAL : RED_OCHRE),
      spray(x + 4, 104, 18, 16, k % 2 === 0 ? HIDE : STRAW, 0.8),
    ) +
    patch(
      `M${x - 34} 92C${x - 34} 50 ${x - 14} 44 ${x} 44S${x + 34} 50 ${x + 34} 92C${x + 14} 84 ${x - 14} 84 ${x - 34} 92Z`,
      k % 2 === 0 ? HIDE : EARTH,
      spray(x - 10, 56, 26, 24, OCHRE, 0.9),
    ) +
    limbs(
      [
        [
          [x - 24, 330, 26],
          [x - 24, 380, 22],
          [x - 34, 390, 18],
        ],
        [
          [x + 24, 330, 26],
          [x + 24, 380, 22],
          [x + 34, 390, 18],
        ],
      ],
      k % 2 === 0 ? COAL : HIDE,
    );
  const places = tones.map((unused, k) => 60 + k * 120);
  return (
    spray(300, 380, 330, 50, CLAY, 0.6) +
    pigment(
      patch("M-10 384C150 376 440 378 610 386V420H-10Z", EARTH) +
        places.map(soldier).join("") +
        tones.map(shield).join(""),
    ) +
    fineLines(
      places
        .map(
          (x) =>
            oval(x - 10, 99, 6, 4.6, CREAM) +
            oval(x + 10, 99, 6, 4.6, CREAM) +
            dots(
              [
                [x - 9, 99],
                [x + 11, 99],
              ],
              3,
              COAL,
            ),
        )
        .join("") +
        tones.map(marks).join("") +
        places
          .map((x) => stroke(`M${x - 34} 360H${x - 14}M${x + 14} 360H${x + 34}`, 4, CREAM))
          .join("") +
        dots(
          [
            [20, 20],
            [140, 24],
            [260, 18],
            [380, 22],
            [500, 20],
          ],
          4,
          BLOOD,
        ),
    )
  );
};

const weaponsInTheEarth = () => {
  const iron = "#a89c8c";
  const rust = (x, y) => spray(x, y, 26, 34, RUST, 0.8);
  return (
    spray(440, 130, 250, 170, "#c2662f", 0.7) +
    hand(44, 50, 0.52, -10, OCHRE) +
    farHerd(
      [
        ["stag", 250, 316, 0.22],
        ["stag", 372, 322, 0.18, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      shaded(oval(484, 112, 104, 100, BRIGHT), spray(462, 80, 90, 74, STRAW, 1)) +
        limb(
          [
            [116, 380, 22],
            [112, 200, 22],
            [112, 60, 22],
          ],
          HIDE,
        ) +
        limb(
          [
            [106, 370, 7],
            [104, 70, 7],
          ],
          CLAY,
        ) +
        patch(
          "M112-6C126 22 128 50 122 78H100C96 50 98 22 112-6Z",
          iron,
          spray(106, 20, 14, 40, CHALK, 1),
        ) +
        patch(
          "M112 86C150 84 176 56 208 58 236 98 236 160 200 206 172 176 146 160 112 160Z",
          iron,
          spray(190, 96, 60, 50, CHALK, 1) + spray(140, 150, 60, 30, SOOT, 0.7) + rust(200, 176),
        ) +
        patch(
          "M112 96C86 96 66 104 40 122 66 140 90 146 112 146Z",
          iron,
          spray(76, 112, 40, 18, CHALK, 0.9) + rust(60, 126),
        ) +
        limbs(
          [
            [
              [98, 84, 13],
              [128, 84, 13],
            ],
            [
              [98, 162, 13],
              [128, 162, 13],
            ],
          ],
          BLOOD,
        ) +
        limb(
          [
            [262, 376, 9],
            [290, 268, 17],
            [326, 120, 18],
            [360, -20, 17],
          ],
          CLAY,
        ) +
        limb(
          [
            [288, 260, 6],
            [352, -10, 6],
          ],
          STRAW,
        ) +
        patch(
          "M294 214C318 244 306 312 268 390 246 312 256 246 294 214Z",
          iron,
          spray(282, 260, 22, 60, CHALK, 1) + rust(272, 340),
        ) +
        limb(
          [
            [284, 222, 26],
            [306, 228, 26],
          ],
          BLOOD,
        ) +
        patch(
          "M448 230H520C522 300 508 360 484 420 460 360 446 300 448 230Z",
          iron,
          spray(466, 270, 22, 90, CHALK, 1) + spray(512, 300, 26, 110, SOOT, 0.7) + rust(488, 340),
        ) +
        limb(
          [
            [418, 226, 28],
            [484, 216, 30],
            [550, 226, 28],
          ],
          HIDE,
        ) +
        limb(
          [
            [484, 210, 32],
            [484, 150, 34],
          ],
          BLOOD,
        ) +
        shaded(oval(484, 134, 34, 20, HIDE), spray(474, 126, 26, 12, OCHRE, 1)) +
        patch(
          "M-10 348C60 336 100 350 130 344 200 334 250 352 300 346 400 338 460 354 500 346 550 338 590 346 610 344V420H-10Z",
          SOOT,
          spray(300, 350, 320, 24, HIDE, 1),
        ) +
        bulk(
          [
            [
              [430, 108, 9],
              [462, 88, 30],
              [498, 74, 46],
              [530, 52, 32],
            ],
            [
              [528, 50, 34],
              [544, 42, 32],
            ],
            [
              [552, 44, 14],
              [584, 52, 5],
            ],
          ],
          COAL,
          { light: HIDE, shade: COAL },
        ) +
        limbs(
          [
            [
              [486, 92, 7],
              [480, 120, 6],
            ],
            [
              [502, 92, 7],
              [500, 120, 6],
            ],
          ],
          COAL,
        ),
    ) +
    fineLines(
      oval(546, 38, 5, 4.6, CREAM) +
        dots([[547, 38]], 2.4, COAL) +
        stroke("M470 98Q492 98 508 80M462 88Q480 88 494 72", 4, HIDE) +
        strokes(
          [
            [472, 160, 24, 8],
            [472, 176, 24, 8],
            [472, 192, 24, 8],
          ],
          5,
          OCHRE,
        ) +
        stroke("M485 246V340", 5, SOOT) +
        strokes(
          [
            [104, 330, -22, 14],
            [130, 332, 24, 12],
            [250, 340, -20, 14],
            [288, 342, 22, 12],
            [440, 336, -24, 14],
            [530, 338, 24, 12],
          ],
          6,
          CLAY,
        ) +
        dots(
          [
            [60, 380],
            [180, 372],
            [220, 390],
            [340, 376],
            [400, 390],
            [570, 378],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const swordAndKneeler = () => {
  const fighterKneeling = inPose("kneeling", {
    at: [122, 294],
    size: 1.12,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [44, -60],
        [82, -100],
      ],
      [
        [40, -52],
        [88, -88],
      ],
    ],
  });
  return (
    spray(400, 190, 260, 220, "#f0c080", 0.8) +
    hand(46, 50, 0.54, -10, BLOOD) +
    farHerd([
      ["stag", 154, 60, 0.26],
      ["stag", 210, 72, 0.2],
    ]) +
    pigment(
      patch("M-10 378C150 368 440 370 610 380V420H-10Z", SOOT) +
        patch(
          "M352 128H452C456 220 448 300 402 388 356 300 348 220 352 128Z",
          "#8d8073",
          spray(374, 200, 30, 150, CHALK, 1) + spray(440, 240, 34, 170, SOOT, 0.85),
        ) +
        limb(
          [
            [402, 140, 13],
            [402, 250, 11],
            [402, 340, 6],
          ],
          "#5d5248",
        ) +
        bulk(
          [
            [
              [284, 140, 26],
              [330, 122, 32],
              [402, 116, 38],
              [474, 122, 32],
              [520, 140, 26],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: HIDE },
        ) +
        limb(
          [
            [402, 104, 36],
            [402, 44, 34],
          ],
          BLOOD,
        ) +
        shaded(oval(402, 26, 30, 25, BRIGHT), spray(392, 14, 24, 18, CHALK, 1)) +
        shaded(oval(402, 118, 15, 14, BLOOD), spray(398, 112, 10, 9, RUST, 1)) +
        patch(
          "M330 392C340 366 370 358 402 360S466 366 476 392Z",
          HIDE,
          spray(390, 362, 50, 16, CLAY, 1),
        ) +
        fighterKneeling.paint,
    ) +
    fineLines(
      fighterKneeling.lines +
        strokes(
          [
            [386, 60, 32, 10],
            [386, 76, 32, 10],
            [386, 92, 32, 10],
          ],
          6,
          OCHRE,
        ) +
        strokes(
          [
            [314, 200, -34, -12],
            [312, 236, -38, 0],
            [318, 272, -32, 12],
            [490, 200, 34, -12],
            [494, 236, 38, 0],
            [488, 272, 32, 12],
          ],
          8,
          CREAM,
        ) +
        dots(
          [
            [300, 134],
            [326, 126],
            [478, 126],
            [504, 134],
          ],
          5,
          HIDE,
        ) +
        stroke("M366 150Q360 220 380 300", 5, CHALK) +
        dots(
          [
            [40, 394],
            [220, 392],
            [270, 396],
            [540, 394],
          ],
          5,
          CLAY,
        ),
    )
  );
};

export const TECHS = {
  "Heavy Shield": { seed: 334, draw: lockedShields },
  "Iron Weapons": { seed: 335, draw: weaponsInTheEarth },
  Sword: { seed: 336, draw: swordAndKneeler },
};
