import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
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
import { bulk, farHerd, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, within } from "../shapes.mjs";

const heroHoldsLion = () => {
  const hero = inPose("standing", {
    at: [186, 236],
    size: 1.06,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "long",
    chest: [24, -76],
    head: [40, -136],
    legs: [
      [
        [-46, 50],
        [-78, 122],
        [-54, 132],
      ],
      [
        [40, 56],
        [36, 130],
        [62, 138],
      ],
    ],
    arms: [
      [
        [70, -84],
        [122, -104],
      ],
      [
        [74, -34],
        [128, -36],
      ],
    ],
  });
  const mane = around(15, 392, 96, 58, 58);
  const beast = [
    [
      [430, 170, 92],
      [446, 236, 92],
      [440, 296, 88],
    ],
    [
      [440, 306, 62],
      [400, 344, 38],
      [414, 384, 25],
      [382, 392, 22],
    ],
    [
      [462, 306, 58],
      [482, 348, 36],
      [470, 384, 25],
      [442, 394, 22],
    ],
  ];
  const paw = (points) => bulk([points], OCHRE, { light: STRAW, shade: HIDE });
  return (
    spray(340, 180, 300, 190, "#f0c080", 0.8) +
    hand(44, 48, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 548, 62, 0.24, -1],
      ["stag", 110, 66, 0.2],
    ]) +
    pigment(
      patch("M-10 378C150 368 440 370 610 380V420H-10Z", BLOOD) +
        patch(
          "M196 160C150 170 96 220 60 330L88 322 104 350 128 326 152 346C160 300 190 250 212 220Z",
          RED_OCHRE,
          spray(130, 230, 50, 70, RUST, 1),
        ) +
        limb(
          [
            [478, 300, 18],
            [540, 304, 14],
            [562, 252, 12],
          ],
          OCHRE,
        ) +
        shaded(oval(562, 238, 19, 23, SOOT)) +
        paw([
          [412, 164, 48],
          [340, 190, 34],
          [268, 206, 28],
        ]) +
        bulk(beast, OCHRE, { light: STRAW, shade: HIDE, more: spray(410, 236, 36, 70, CREAM, 1) }) +
        mane.map(([x, y]) => oval(x, y, 24, 24, SOOT)).join("") +
        shaded(oval(392, 96, 60, 60, SOOT), spray(420, 60, 70, 50, HIDE, 1)) +
        oval(424, 54, 14, 14, OCHRE) +
        patch(
          "M356 66C376 48 416 50 430 76 438 104 420 134 392 138 366 142 336 128 330 110 330 96 350 90 356 66Z",
          OCHRE,
          spray(376, 74, 40, 30, STRAW, 1),
        ) +
        patch("M330 104C324 98 330 90 342 92L348 102 338 110Z", COAL) +
        patch("M334 118C352 114 372 116 384 112 380 134 352 140 336 132Z", RED_OCHRE) +
        hero.paint +
        paw([
          [420, 200, 46],
          [350, 250, 34],
          [262, 252, 28],
        ]),
    ) +
    fineLines(
      within(patch("M0 0H240V420H0Z", COAL), hero.lines) +
        oval(376, 86, 7, 6, CREAM) +
        oval(374, 87, 3.6, 3.6, COAL) +
        stroke("M340 119 344 127 350 118 356 126 362 117 368 124 374 115", 4, CHALK) +
        strokes(
          [
            [262, 194, -14, 2],
            [262, 206, -15, 5],
            [264, 218, -13, 8],
            [254, 240, -14, 2],
            [252, 252, -15, 5],
            [256, 264, -13, 8],
          ],
          5,
          CHALK,
        ) +
        strokes(
          [
            [430, 200, 8, 16],
            [452, 220, 8, 16],
            [464, 250, 6, 16],
            [450, 276, 6, 16],
            [474, 206, 6, 16],
            [472, 284, 6, 16],
          ],
          5,
          HIDE,
        ) +
        strokes(
          [
            [300, 44, -12, -18],
            [322, 34, -4, -20],
            [284, 64, -20, -8],
          ],
          6,
          BLOOD,
        ) +
        dots(
          [
            [30, 396],
            [280, 390],
            [330, 396],
            [530, 392],
            [570, 396],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const scrollOfAStory = () => {
  const roller = (x) =>
    limb(
      [
        [x, 26, 17],
        [x, 384, 17],
      ],
      HIDE,
    ) +
    shaded(
      limb(
        [
          [x, 66, 48],
          [x, 346, 48],
        ],
        CLAY,
      ),
      spray(x - 8, 200, 16, 150, CHALK, 1) + spray(x + 22, 200, 18, 160, HIDE, 1),
    ) +
    shaded(oval(x, 26, 15, 13, BLOOD)) +
    shaded(oval(x, 384, 15, 13, BLOOD));
  const hero = inPose("standing", {
    at: [448, 238],
    size: 0.52,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "short",
    arms: [
      [
        [-26, -40],
        [-44, -10],
      ],
      [
        [36, -86],
        [58, -116],
      ],
    ],
  });
  const serpent = bulk(
    [
      [
        [238, 262, 44],
        [262, 204, 38],
        [250, 150, 34],
        [288, 118, 34],
      ],
      [
        [288, 116, 36],
        [326, 126, 24],
      ],
      [
        [270, 300, 40],
        [312, 252, 58],
        [352, 300, 40],
      ],
      [
        [366, 300, 28],
        [384, 274, 32],
        [404, 300, 18],
      ],
    ],
    RED_OCHRE,
    { light: RUST, shade: SOOT },
  );
  return (
    spray(300, 200, 330, 200, "#f6dc9a", 0.8) +
    hand(28, 34, 0.4, -10, BLOOD) +
    farHerd([["stag", 300, 26, 0.16]]) +
    pigment(
      patch(
        "M70 72C200 62 400 80 530 70V340C400 350 200 332 70 342Z",
        CREAM,
        spray(260, 130, 200, 80, CHALK, 1) + spray(300, 344, 260, 50, CLAY, 0.8),
      ) +
        roller(66) +
        roller(534) +
        shaded(oval(480, 104, 20, 20, BRIGHT)) +
        serpent +
        patch(
          "M106 226C126 236 196 236 218 224 212 252 194 266 164 266 132 266 114 252 106 226Z",
          HIDE,
        ) +
        limb(
          [
            [160, 232, 7],
            [160, 122, 6],
          ],
          HIDE,
        ) +
        patch(
          "M166 128C200 144 208 176 198 210L166 216Z",
          BLOOD,
          spray(180, 160, 20, 30, RUST, 1),
        ) +
        patch("M154 138 116 210 154 214Z", BRIGHT) +
        patch(
          "M94 276C180 264 420 268 506 276V322C400 328 200 318 94 324Z",
          HIDE,
          spray(300, 280, 200, 14, CLAY, 1),
        ) +
        patch("M414 270C424 256 470 254 482 270L494 312H400Z", COAL) +
        hero.paint +
        limb(
          [
            [418, 178, 7],
            [388, 132, 5],
          ],
          "#6d6157",
        ) +
        limb(
          [
            [600, 270, 13],
            [508, 374, 11],
            [496, 390, 4],
          ],
          SOOT,
        ),
    ) +
    fineLines(
      hero.lines +
        oval(296, 112, 5, 5, CREAM) +
        stroke("M306 134 312 128 318 135 324 129", 3.6, CREAM) +
        ripples(
          [
            [108, 294, 5, 7],
            [264, 296, 4, 7],
            [140, 312, 8, 6],
          ],
          5,
          CREAM,
        ) +
        strokes(
          around(8, 480, 104, 1, 1).map(([x, y]) => [
            480 + (x - 480) * 27,
            104 + (y - 104) * 27,
            (x - 480) * 10,
            (y - 104) * 10,
          ]),
          5,
          BRIGHT,
        ) +
        dots(
          [
            [238, 236],
            [250, 206],
            [254, 174],
            [298, 256],
            [320, 240],
            [334, 258],
          ],
          4.6,
          STRAW,
        ) +
        dots(
          [
            [110, 92],
            [160, 88],
            [210, 90],
            [260, 92],
            [310, 94],
            [360, 94],
            [410, 92],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const sageAndPupil = () => {
  const sage = inPose("sitting", {
    at: [172, 286],
    size: 1.18,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    hairColour: CREAM,
    arms: [
      [
        [46, -40],
        [76, 2],
      ],
      [
        [58, -76],
        [96, -128],
      ],
    ],
  });
  const pupil = inPose("sitting", {
    at: [446, 312],
    size: 0.92,
    look: -1,
    skin: RED_OCHRE,
    light: STRAW,
    shade: BLOOD,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [44, -30],
        [68, -8],
      ],
      [
        [52, -84],
        [38, -118],
      ],
    ],
  });
  const column = (x) =>
    patch(
      `M${x - 26} 60H${x + 26}L${x + 22} 372H${x - 22}Z`,
      HIDE,
      spray(x - 10, 200, 18, 170, CLAY, 1) + spray(x + 24, 220, 18, 170, SOOT, 0.9),
    ) +
    limb(
      [
        [x - 28, 62, 20],
        [x + 28, 62, 20],
      ],
      EARTH,
    ) +
    limb(
      [
        [x - 28, 374, 20],
        [x + 28, 374, 20],
      ],
      EARTH,
    );
  return (
    spray(300, 180, 280, 180, "#f0dcae", 0.7) +
    hand(300, 96, 0.46, 0, BLOOD) +
    farHerd([
      ["stag", 120, 104, 0.2],
      ["stag", 480, 110, 0.22, -1],
    ]) +
    pigment(
      column(34) +
        column(566) +
        patch("M-10-10H610V44C500 28 100 28-10 44Z", BLOOD, spray(300, 26, 300, 24, RUST, 1)) +
        patch("M-10 376C150 366 440 368 610 378V420H-10Z", HIDE) +
        patch(
          "M96 292H214V382H96Z",
          "#8d8073",
          spray(130, 306, 50, 30, CHALK, 1) + spray(200, 376, 60, 40, COAL, 0.7),
        ) +
        patch("M410 318H508V382H410Z", CLAY, spray(440, 326, 40, 24, STRAW, 1)) +
        oval(306, 386, 66, 18, STRAW) +
        sage.paint +
        patch(
          "M192 142C196 176 206 206 222 226 238 206 240 176 236 154 222 162 206 156 192 142Z",
          CREAM,
          spray(212, 166, 18, 40, CHALK, 1),
        ) +
        pupil.paint,
    ) +
    fineLines(
      sage.lines +
        pupil.lines +
        strokes(
          [
            [206, 168, 6, 26],
            [218, 172, 4, 34],
            [230, 170, -2, 28],
          ],
          3.6,
          CLAY,
        ) +
        stroke("M262 386C270 372 342 372 350 386 342 400 270 400 262 386", 5, BLOOD) +
        dots(
          [
            [288, 386],
            [306, 382],
            [324, 387],
          ],
          4.6,
          HIDE,
        ) +
        strokes(
          [
            [300, 150, 14, -14],
            [318, 172, 20, -4],
            [308, 196, 18, 8],
          ],
          6,
          BLOOD,
        ) +
        strokes(
          [
            [372, 224, -14, -10],
            [366, 244, -18, 0],
          ],
          6,
          BRIGHT,
        ) +
        stroke(
          "M20 22 44 8 68 22 92 8 116 22 140 8 164 22 188 8 212 22 236 8 260 22 284 8 308 22 332 8 356 22 380 8 404 22 428 8 452 22 476 8 500 22 524 8 548 22 572 8",
          6,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Heroism: { seed: 432, draw: heroHoldsLion },
  Literature: { seed: 433, draw: scrollOfAStory },
  Philosophy: { seed: 434, draw: sageAndPupil },
};
