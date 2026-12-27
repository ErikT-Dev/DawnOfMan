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
import { around, limb, limbs, placed, shape } from "../shapes.mjs";

const ironOverTheShare = () => {
  const iron = "#a89c8c";
  const jaw = (look) =>
    placed(
      0,
      0,
      1,
      0,
      bulk(
        [
          [
            [-22, 196, 14],
            [-16, 60, 16],
            [6, -20, 22],
            [44, -84, 22],
            [14, -170, 13],
          ],
        ],
        iron,
        { light: CHALK, shade: "#5d5248" },
      ),
      look,
    );
  const farmer = inPose("standing", {
    at: [548, 304],
    size: 0.56,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "short",
    arms: [
      [
        [10, -40],
        [30, -8],
      ],
      [
        [34, -60],
        [66, -78],
      ],
    ],
  });
  return (
    spray(300, 200, 320, 190, "#f0dcae", 0.45) +
    hand(46, 48, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 548, 72, 0.26, -1],
      ["bison", 60, 330, 0.55],
    ]) +
    pigment(
      patch(
        "M176 104C250 82 350 82 424 104 428 220 384 326 300 412 216 326 172 220 176 104Z",
        "#4a3f38",
        spray(230, 150, 80, 90, "#8d8073", 1) + spray(360, 300, 80, 100, COAL, 0.7),
      ) +
        placed(300, 214, 1, 48, jaw(1) + jaw(-1)) +
        placed(
          300,
          214,
          1,
          -46,
          limb(
            [
              [0, 188, 24],
              [0, -150, 22],
            ],
            RED_OCHRE,
          ) +
            limb(
              [
                [-6, 180, 7],
                [-6, -120, 7],
              ],
              RUST,
            ) +
            patch(
              "M-68-212C-20-204 20-204 68-212L64-122C20-130-20-130-64-122Z",
              iron,
              spray(-30, -196, 50, 34, CHALK, 1) + spray(30, -124, 60, 26, "#5d5248", 1),
            ),
        ) +
        farmer.paint,
    ) +
    fineLines(
      farmer.lines +
        dots([[300, 214]], 8, OCHRE) +
        stroke("M300 398 300 330M270 356 254 330M330 356 346 330", 5, BONE) +
        strokes(
          [
            [60, 200, 34, 10],
            [96, 236, 30, -14],
            [70, 260, 36, 4],
            [120, 282, 26, 18],
          ],
          7,
          SOOT,
        ) +
        dots(
          [
            [140, 380],
            [170, 390],
            [200, 376],
            [420, 384],
            [450, 394],
            [400, 366],
            [482, 380],
          ],
          5,
          SOOT,
        ) +
        dots(
          Array.from({ length: 7 }, (unused, k) => [210 + k * 30, 28 + (k % 2) * 8]),
          5,
          BLOOD,
        ),
    )
  );
};

const glowingBloom = () => {
  const lump = shape(
    around(16, 292, 214, 1, 1).map(([x, y], k) => {
      const r = [128, 134, 118, 136, 140, 116, 128, 138, 122, 112, 134, 142, 126, 134, 114, 130][k];
      return [292 + (x - 292) * r * 1.12, 214 + (y - 214) * r];
    }),
  );
  const hammer = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [0, 0, 20],
          [0, -230, 20],
        ],
        OCHRE,
      ) +
        patch(
          "M-54-26H54L48 40H-48Z",
          "#8d8073",
          spray(-20, -20, 44, 24, CHALK, 1) + spray(10, 42, 50, 20, COAL, 0.8),
        ),
    );
  return (
    spray(292, 214, 320, 220, "#c2562f", 0.8) +
    hand(44, 364, 0.5, -10, OCHRE) +
    pigment(
      patch(
        lump,
        SOOT,
        spray(292, 214, 170, 150, RED_OCHRE, 1) +
          spray(292, 214, 110, 96, BRIGHT, 1) +
          spray(286, 208, 62, 54, CHALK, 1),
      ) +
        [
          [196, 150, 15],
          [388, 158, 17],
          [184, 262, 17],
          [400, 268, 14],
          [262, 318, 15],
          [338, 314, 18],
          [292, 104, 15],
        ]
          .map(([x, y, r]) =>
            shaded(oval(x, y, r, r * 0.8, COAL), spray(x + 3, y + 5, r, r * 0.6, RUST, 0.9)),
          )
          .join("") +
        hammer(112, 88, -52) +
        hammer(486, 82, 50) +
        hammer(506, 316, 124),
    ) +
    fineLines(
      strokes(
        [
          [150, 60, 14, -22],
          [176, 54, 4, -26],
          [430, 46, -8, -24],
          [450, 366, 0, 26],
          [420, 356, -14, 22],
          [96, 200, -34, -4],
          [92, 232, -34, 8],
          [104, 264, -30, 18],
          [228, 58, -4, -28],
          [340, 60, 6, -28],
          [470, 204, 32, -6],
          [252, 372, -8, 24],
          [320, 374, 6, 24],
          [170, 348, -20, 20],
        ],
        7,
        STRAW,
      ) +
        dots(
          [
            [60, 170],
            [48, 270],
            [120, 320],
            [200, 30],
            [290, 24],
            [386, 26],
            [530, 200],
            [560, 180],
            [220, 392],
            [360, 388],
            [60, 214],
          ],
          5,
          CREAM,
        ),
    )
  );
};

const redWaterHill = () => {
  const donkey = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      limbs(
        [
          [
            [-46, 10, 26],
            [-42, 92, 13],
          ],
          [
            [34, 10, 26],
            [36, 92, 13],
          ],
        ],
        EARTH,
      ) +
        limb(
          [
            [70, 0, 8],
            [86, 50, 12],
          ],
          SOOT,
        ) +
        bulk(
          [
            [
              [56, -8, 62],
              [0, 0, 62],
              [-50, -10, 60],
            ],
            [
              [-54, -18, 48],
              [-86, -64, 36],
            ],
            [
              [-84, -70, 38],
              [-112, -48, 25],
              [-126, -36, 22],
            ],
            [
              [-58, 10, 28],
              [-58, 96, 13],
            ],
            [
              [58, 8, 32],
              [56, 96, 13],
            ],
          ],
          colour,
          { light, shade: COAL },
        ) +
        limbs(
          [
            [
              [-78, -86, 13],
              [-72, -128, 7],
            ],
            [
              [-92, -86, 13],
              [-98, -126, 7],
            ],
          ],
          colour,
        ) +
        limb(
          [
            [-66, -88, 14],
            [-38, -40, 14],
          ],
          COAL,
        ) +
        patch("M-36-46H46L38 22H-26Z", OCHRE, spray(0, -40, 50, 30, STRAW, 1)) +
        shaded(oval(5, -50, 38, 17, RED_OCHRE), spray(-4, -58, 26, 10, RUST, 1)) +
        stroke("M-32-24H42M-29-2H40", 5, HIDE) +
        oval(-98, -70, 5, 4, CREAM),
    );
  const miner = inPose("standing", {
    at: [386, 296],
    size: 0.54,
    look: -1,
    skin: OCHRE,
    light: CHALK,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [24, -40],
        [60, -40],
      ],
      [
        [20, -30],
        [54, -28],
      ],
    ],
  });
  return (
    spray(130, 100, 240, 150, "#f0c080", 0.7) +
    hand(46, 48, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 150, 62, 0.26],
      ["stag", 208, 74, 0.2],
    ]) +
    pigment(
      patch(
        "M250 420C280 280 330 120 420 60 490 14 560 6 610 4V420Z",
        BLOOD,
        spray(440, 80, 140, 80, RUST, 0.9) + spray(520, 400, 200, 110, SOOT, 0.9),
      ) +
        patch("M-10 344C120 336 300 340 610 350V420H-10Z", SOOT) +
        patch("M404 344C402 250 408 150 416 130H554C562 160 566 250 566 344Z", COAL) +
        patch(
          "M404 420C380 384 440 350 456 310 476 284 508 284 520 310 540 350 560 380 548 420Z",
          RED_OCHRE,
          spray(488, 330, 50, 60, RUST, 1),
        ) +
        patch(
          "M-10 408C120 378 300 396 420 366L560 420H-10Z",
          RED_OCHRE,
          spray(240, 392, 220, 20, RUST, 1),
        ) +
        limbs(
          [
            [
              [404, 346, 26],
              [412, 130, 26],
            ],
            [
              [566, 346, 26],
              [558, 130, 26],
            ],
            [
              [384, 118, 28],
              [586, 114, 28],
            ],
          ],
          CREAM,
        ) +
        limbs(
          [
            [
              [410, 340, 8],
              [418, 140, 8],
            ],
            [
              [572, 340, 8],
              [564, 140, 8],
            ],
            [
              [390, 126, 8],
              [582, 122, 8],
            ],
          ],
          CLAY,
        ) +
        donkey(286, 262, 0.8, HIDE, CLAY) +
        donkey(132, 256, 0.98, COAL, HIDE) +
        miner.paint,
    ) +
    fineLines(
      miner.lines +
        stroke(
          "M60 396q20-8 40 0t40-2M250 396q20-8 40-2M440 396q16-10 32 0t32 0M470 340q14-8 28 0",
          5,
          CREAM,
        ) +
        dots(
          [
            [360, 180],
            [380, 120],
            [440, 78],
            [500, 52],
            [560, 66],
            [350, 240],
            [590, 200],
          ],
          6,
          OCHRE,
        ) +
        strokes(
          [
            [430, 90, 14, -14],
            [520, 84, 16, -10],
            [360, 210, 8, -20],
          ],
          5,
          SOOT,
        ),
    )
  );
};

export const TECHS = {
  "Iron Tools": { seed: 350, draw: ironOverTheShare },
  Iron: { seed: 351, draw: glowingBloom },
  "Iron Ore Mine": { seed: 352, draw: redWaterHill },
};
