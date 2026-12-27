import { blaze } from "../fire_and_stones.mjs";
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
import { bulk, farHerd, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const skullInFumes = () => {
  const smelter = inPose("standing", {
    at: [476, 262],
    size: 1.04,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    chest: [26, -72],
    head: [58, -122],
    arms: [
      [
        [50, -30],
        [66, -84],
      ],
      [
        [4, -20],
        [34, 6],
      ],
    ],
  });
  const cloud = [
    [116, 92, 62, 50],
    [176, 48, 74, 50],
    [254, 52, 70, 50],
    [312, 100, 60, 52],
    [288, 164, 62, 44],
    [136, 160, 60, 44],
    [214, 120, 100, 84],
    [212, 206, 46, 30],
  ];
  return (
    spray(214, 150, 280, 200, "#c2662f", 0.7) +
    hand(560, 50, 0.52, 8, OCHRE) +
    farHerd([["stag", 470, 54, 0.24, -1]], CLAY, 0.6) +
    pigment(
      patch("M-10 376C150 368 440 370 610 378V420H-10Z", SOOT) +
        shaded(
          cloud.map(([x, y, rx, ry]) => oval(x, y, rx, ry, BRIGHT)).join(""),
          spray(170, 60, 150, 70, STRAW, 0.9) + spray(210, 220, 190, 60, HIDE, 0.95),
        ) +
        patch(
          "M214 40C268 40 294 74 290 112 288 134 274 144 262 148L258 186H170L166 148C154 144 140 134 138 112 134 74 160 40 214 40Z",
          CREAM,
          spray(196, 70, 70, 50, CHALK, 1),
        ) +
        oval(182, 112, 22, 23, COAL) +
        oval(246, 112, 22, 23, COAL) +
        fill("M214 128 224 150H204Z", COAL) +
        patch(
          "M116 238C200 230 240 230 318 238 312 300 296 336 282 352H150C134 336 120 300 116 238Z",
          "#6d6157",
          spray(156, 270, 60, 60, CHALK, 0.7) + spray(230, 356, 120, 36, COAL, 0.9),
        ) +
        shaded(oval(216, 238, 101, 17, RED_OCHRE), spray(216, 236, 70, 11, STRAW, 1)) +
        Array.from({ length: 13 }, (unused, k) =>
          shaded(
            oval(108 + k * 18, 368 + (k % 3) * 7, 16, 12, [COAL, BLOOD, SOOT, RED_OCHRE][k % 4]),
            spray(104 + k * 18, 362 + (k % 3) * 7, 14, 8, k % 4 === 3 ? STRAW : RUST, 0.7),
          ),
        ).join("") +
        smelter.paint +
        [
          [34, 372, 26, 18],
          [62, 386, 24, 15],
          [24, 394, 22, 14],
        ]
          .map(([x, y, rx, ry]) =>
            shaded(oval(x, y, rx, ry, "#8d8073"), spray(x - 6, y - 8, rx, ry, CHALK, 0.9)),
          )
          .join("") +
        placed(
          546,
          392,
          0.86,
          180,
          limb(
            [
              [-34, 0, 8],
              [0, 0, 28],
              [30, 4, 18],
            ],
            CREAM,
          ) +
            limb(
              [
                [4, 6, 14],
                [-24, 20, 6],
              ],
              CLAY,
            ) +
            limbs(
              [
                [
                  [4, 10, 4],
                  [10, 34, 4],
                ],
                [
                  [-6, 10, 4],
                  [-4, 34, 4],
                ],
              ],
              OCHRE,
            ),
        ),
    ) +
    fineLines(
      smelter.lines +
        stroke("M192 160V184M206 162V186M222 162V186M236 160V184", 5, COAL) +
        strokes(
          [
            [396, 142, -26, -8],
            [394, 158, -30, 2],
            [398, 172, -24, 12],
          ],
          6,
          CREAM,
        ) +
        dots(
          [
            [96, 60],
            [330, 60],
            [110, 176],
            [330, 160],
            [250, 200],
            [340, 128],
          ],
          5,
          BLOOD,
        ) +
        stroke("M124 268Q216 284 310 268", 5, CREAM),
    )
  );
};

const streamsBecomeOne = () => {
  const ladle = (look) =>
    placed(
      300,
      0,
      1,
      0,
      limb(
        [
          [-160, 74, 22],
          [-230, 46, 20],
          [-330, 20, 20],
        ],
        HIDE,
      ) +
        limb(
          [
            [-160, 69, 7],
            [-320, 15, 7],
          ],
          CLAY,
        ) +
        patch(
          "M-206 62H-88C-90 108-116 134-148 134S-204 108-206 62Z",
          "#6d6157",
          spray(-160, 80, 40, 40, CHALK, 0.8) + spray(-140, 140, 60, 24, COAL, 0.8),
        ),
      look,
    );
  const pour = (look, colour, light) =>
    placed(
      300,
      0,
      1,
      0,
      bulk(
        [
          [
            [-196, 64, 14],
            [-120, 62, 22],
            [-84, 74, 30],
            [-52, 124, 34],
            [-22, 184, 36],
            [-12, 226, 34],
          ],
        ],
        colour,
        { light, shade: colour },
      ),
      look,
    );
  return (
    spray(300, 230, 280, 210, "#a4341a", 0.75) +
    hand(44, 360, 0.5, -10, OCHRE) +
    farHerd([["stag", 300, 54, 0.24]], CLAY, 0.6) +
    pigment(
      ladle(1) +
        ladle(-1) +
        pour(1, RED_OCHRE, RUST) +
        pour(-1, "#a89c8c", CHALK) +
        bulk(
          [
            [
              [300, 214, 54],
              [300, 260, 50],
              [300, 318, 56],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: BRIGHT },
        ) +
        limb(
          [
            [300, 226, 16],
            [300, 312, 18],
          ],
          CHALK,
        ) +
        patch(
          "M136 306H464C458 352 442 382 424 400H176C158 382 142 352 136 306Z",
          SOOT,
          spray(210, 340, 90, 40, HIDE, 1),
        ) +
        shaded(oval(300, 308, 160, 24, BRIGHT), spray(300, 306, 130, 18, CHALK, 1)),
    ) +
    fineLines(
      strokes(
        [
          [212, 200, -26, -22],
          [196, 226, -32, -10],
          [204, 254, -34, 4],
          [230, 178, -16, -26],
          [388, 200, 26, -22],
          [404, 226, 32, -10],
          [396, 254, 34, 4],
          [370, 178, 16, -26],
        ],
        7,
        OCHRE,
      ) +
        dots(
          [
            [140, 180],
            [120, 220],
            [150, 276],
            [460, 180],
            [480, 220],
            [450, 276],
            [176, 156],
            [424, 156],
            [96, 250],
            [504, 250],
          ],
          5.4,
          STRAW,
        ) +
        stroke(
          "M172 356 192 338 212 356 232 338 252 356 272 338 292 356 312 338 332 356 352 338 372 356 392 338 412 356 428 342",
          6,
          CREAM,
        ),
    )
  );
};

const furnaceAndTreader = () => {
  const treader = inPose("standing", {
    at: [474, 240],
    size: 1,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "bun",
    arms: [
      [
        [36, -40],
        [70, -58],
      ],
      [
        [30, -30],
        [60, -14],
      ],
    ],
    legs: [
      [
        [-10, 62],
        [-16, 122],
        [8, 134],
      ],
      [
        [46, 30],
        [40, 88],
        [66, 92],
      ],
    ],
  });
  return (
    spray(230, 160, 250, 200, "#fbecc0", 0.7) +
    softly(
      [
        [
          [214, 40, 30],
          [260, 14, 40],
          [340, 20, 44],
          [420, -6, 50],
        ],
      ],
      SOOT,
      10,
    ) +
    hand(44, 48, 0.5, -10, BLOOD) +
    farHerd([["stag", 556, 80, 0.26, -1]]) +
    pigment(
      patch("M-10 372C150 364 440 366 610 374V420H-10Z", HIDE) +
        patch(
          "M142 92C190 84 246 84 290 92 304 190 330 290 350 384H82C104 290 130 190 142 92Z",
          RED_OCHRE,
          spray(170, 180, 70, 150, RUST, 1) + spray(320, 280, 80, 150, SOOT, 0.75),
        ) +
        shaded(oval(216, 92, 74, 17, SOOT), spray(216, 90, 50, 12, BRIGHT, 1)) +
        patch(
          "M158 384C156 312 178 278 212 278S268 312 266 384Z",
          COAL,
          spray(212, 380, 60, 60, BLOOD, 1),
        ) +
        treader.paint +
        patch(
          "M382 382C388 344 410 330 440 330 470 330 488 350 490 382Z",
          EARTH,
          spray(420, 340, 50, 24, CLAY, 1),
        ) +
        limb(
          [
            [330, 372, 17],
            [392, 368, 24],
          ],
          "#6d6157",
        ) +
        bulk(
          [
            [
              [206, 388, 22],
              [120, 392, 26],
              [54, 396, 22],
            ],
          ],
          BRIGHT,
          { light: CHALK, shade: BRIGHT },
        ) +
        [
          [34, 352, 24, 18],
          [66, 362, 20, 14],
          [26, 372, 18, 12],
        ]
          .map(([x, y, rx, ry]) =>
            shaded(oval(x, y, rx, ry, COAL), spray(x - 6, y - 8, rx, ry, HIDE, 0.9)),
          )
          .join(""),
    ) +
    blaze(216, 92, 0.72) +
    blaze(212, 384, 0.72) +
    fineLines(
      treader.lines +
        stroke(
          "M134 146Q216 162 300 146M124 204Q216 222 312 204M112 262Q136 270 160 268M268 268Q300 268 324 260",
          6,
          CREAM,
        ) +
        stroke("M404 344 408 378M428 334 432 378M452 334 454 378M474 346 474 378", 5, OCHRE) +
        dots(
          [
            [160, 176],
            [190, 182],
            [220, 184],
            [250, 181],
            [278, 176],
          ],
          6,
          OCHRE,
        ) +
        dots(
          [
            [180, 40],
            [262, 50],
            [166, 60],
            [276, 30],
            [190, 14],
          ],
          4.4,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  "Arsenic Bronze": { seed: 331, draw: skullInFumes },
  "Metal Fusion": { seed: 332, draw: streamsBecomeOne },
  Smelting: { seed: 333, draw: furnaceAndTreader },
};
