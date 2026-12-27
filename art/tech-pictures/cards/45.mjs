import { lined, painted } from "../figures.mjs";
import { fur } from "../fur.mjs";
import { dots, fill, fineLines, hand, oval, pigment, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
  BONE,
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
import { bulk, farHerd, patch, ripples } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { fish, posed } from "../small_parts.mjs";
import { scales } from "../trade_parts.mjs";

const stiltHouses = () => {
  const house = (x, y, size, wall, light, roof) => {
    const thatched = fill("M-98-28C-62-56-36-92-12-126H12C36-92 62-56 98-28L78-18H-78Z", roof);
    return {
      paint: placed(
        x,
        y,
        size,
        0,
        limbs(
          [-62, -22, 22, 62].map((post) => [
            [post, 40, 13],
            [post * 1.06, 186, 11],
          ]),
          SOOT,
        ) +
          patch("M-66-34H66V42H-66Z", wall, spray(-30, 0, 60, 40, light, 0.9)) +
          fill("M-16-14H18V40H-16Z", COAL) +
          limb(
            [
              [-92, 46, 15],
              [92, 46, 15],
            ],
            COAL,
          ) +
          thatched +
          stroke("M-12-124 16-148M12-124-16-148", 8, COAL),
      ),
      lines: placed(
        x,
        y,
        size,
        0,
        within(thatched, fur(6, 44, -90, -120, 180, 92, 0, 20, 3.8, [SOOT, STRAW])) +
          dots(
            [-52, -36, 34, 52].map((at) => [at, 6]),
            5,
            CREAM,
          ),
      ),
    };
  };
  const houses = [
    house(100, 176, 0.86, CREAM, CHALK, HIDE),
    house(502, 172, 0.9, CREAM, CHALK, HIDE),
    house(302, 164, 1.2, RED_OCHRE, RUST, OCHRE),
  ];
  return (
    spray(300, 150, 310, 160, "#e8c090", 0.55) +
    hand(210, 50, 0.46, -8, BLOOD) +
    hand(404, 48, 0.46, 8, BLOOD) +
    pigment(
      patch(
        "M-10 296C80 286 160 306 260 296S480 288 610 298V420H-10Z",
        "#6a2c16",
        spray(300, 294, 340, 30, CLAY, 0.8) + spray(300, 414, 340, 70, COAL, 0.85),
      ) +
        painted(houses) +
        limbs(
          [
            [
              [166, 214, 10],
              [214, 222, 10],
            ],
            [
              [394, 222, 10],
              [438, 214, 10],
            ],
          ],
          COAL,
        ) +
        ripples(
          [
            [-14, 318, 14, 9],
            [396, 318, 9, 9],
          ],
          6.5,
          CREAM,
        ) +
        fish(84, 366, 1, 4, OCHRE, SOOT) +
        fish(214, 376, 0.86, -4, CREAM, SOOT, -1) +
        fish(330, 368, 0.9, 6, RUST, CREAM) +
        patch(
          "M428 336H596C580 370 548 376 516 376S444 368 428 336Z",
          COAL,
          spray(470, 350, 60, 20, HIDE, 0.8),
        ) +
        posed({
          at: [520, 332],
          size: 1,
          skin: CLAY,
          pelt: CREAM,
          look: -1,
          arms: [
            [
              [18, -18],
              [28, -4],
            ],
            [
              [16, -30],
              [30, -26],
            ],
          ],
        }) +
        limb(
          [
            [496, 282, 8],
            [478, 388, 9],
          ],
          OCHRE,
        ),
    ) +
    fineLines(
      lined(houses) +
        ripples(
          [
            [-10, 398, 8, 8],
            [250, 398, 7, 8],
            [500, 398, 5, 8],
          ],
          5,
          BONE,
        ) +
        stroke("M30 60 38 52 46 60M60 40 70 30 80 40M540 40 550 30 560 40", 5, SOOT) +
        dots(
          Array.from({ length: 6 }, (unused, k) => [446 + k * 24, 350 - Math.abs(k - 2.5) * 2]),
          4,
          CREAM,
        ),
    )
  );
};

const wormOnThorn = () => {
  const worm = [
    [146, 64, 24],
    [96, 90, 33],
    [104, 146, 36],
    [166, 154, 37],
    [210, 118, 37],
    [260, 134, 36],
    [262, 186, 32],
    [216, 208, 24],
  ];
  const upper =
    "M620 60C510 44 400 88 300 166 296 184 312 192 330 190 400 188 452 208 470 246L620 250Z";
  const lower =
    "M620 410H470C370 412 288 384 240 324 246 306 262 302 280 306 350 316 430 300 470 246L620 250Z";
  const scales = Array.from({ length: 12 }, (unused, k) => [
    540 + (k % 3) * 28,
    150 + Math.floor(k / 3) * 54 + (k % 2) * 14,
  ]);
  return (
    spray(170, 130, 220, 150, "#e8c090", 0.65) +
    hand(48, 60, 0.5, -10, BLOOD) +
    farHerd(
      [
        ["bison", 326, 48, 0.5],
        ["bison", 400, 40, 0.38],
      ],
      HIDE,
      0.55,
    ) +
    pigment(
      patch(
        "M330 180C420 180 500 210 500 250 480 300 380 330 280 312Z",
        BLOOD,
        spray(450, 250, 90, 60, COAL, 0.9),
      ) +
        patch(
          `${upper}${lower}`,
          COAL,
          spray(470, 110, 170, 50, "#6a4a34", 0.9) + spray(470, 390, 220, 40, CLAY, 0.75),
        ) +
        [
          [330, 184, 22],
          [360, 186, 28],
          [390, 192, 30],
          [418, 202, 26],
          [442, 216, 20],
        ]
          .map(([x, y, long], k) =>
            placed(x, y, 1, 10 + k * 7, fill(`M-13-6H13L-2 ${long + 10}Z`, CHALK)),
          )
          .join("") +
        [
          [286, 310, 24],
          [316, 314, 30],
          [346, 312, 32],
          [376, 306, 28],
          [406, 296, 22],
        ]
          .map(([x, y, long], k) =>
            placed(x, y, 1, 4 - k * 6, fill(`M-13 6H13L-2 ${-long - 10}Z`, CHALK)),
          )
          .join("") +
        oval(486, 142, 32, 30, OCHRE) +
        oval(478, 144, 15, 17, COAL) +
        limb(
          [
            [178, -10, 8],
            [170, 40, 8],
          ],
          CREAM,
        ) +
        limb(
          [
            [170, 34, 20],
            [178, 120, 20],
            [172, 210, 20],
            [138, 256, 19],
            [88, 244, 15],
            [68, 198, 4],
          ],
          SOOT,
        ) +
        bulk([worm], RUST, { light: STRAW, shade: RED_OCHRE }),
    ) +
    fineLines(
      stroke(
        "M82 112 112 120M118 134 110 164M160 136 158 172M190 112 208 136M234 106 228 142M246 158 278 156M242 188 262 204",
        6,
        BLOOD,
      ) +
        stroke("M546 118C526 190 526 300 552 372", 8, "#8a6a4c") +
        strokes(
          scales.map(([x, y]) => [x, y, 14, 6]),
          6,
          BONE,
        ) +
        dots([[474, 138]], 4.6, CHALK) +
        dots(
          [
            [300, 244],
            [330, 232],
            [292, 88],
            [312, 112],
            [60, 316],
            [84, 340],
            [64, 362],
            [216, 270],
          ],
          7,
          CREAM,
        ) +
        ripples(
          [
            [10, 388, 6, 8],
            [40, 292, 3, 8],
          ],
          5.4,
          CREAM,
        ),
    )
  );
};

const boneHook = () => {
  const hook = [
    [
      [308, 74, 38],
      [314, 160, 44],
      [310, 250, 52],
      [278, 330, 56],
      [210, 350, 54],
      [158, 308, 44],
      [146, 246, 30],
      [156, 186, 7],
    ],
  ];
  const barb = "M146 262 222 268 160 204Z";
  return (
    spray(250, 210, 260, 200, "#b8743e", 0.6) +
    hand(48, 62, 0.56, -10, RUST) +
    pigment(
      limb(
        [
          [308, 84, 11],
          [300, 34, 10],
          [322, -14, 10],
        ],
        OCHRE,
      ) +
        bulk(hook, CREAM, { light: CHALK, shade: CLAY }) +
        fill(barb, CREAM) +
        limbs(
          [60, 78, 96, 114].map((y) => [
            [282, y + 5, 11],
            [338, y - 5, 11],
          ]),
          RED_OCHRE,
        ) +
        fish(82, 156, 0.95, -20, RUST) +
        fish(62, 300, 0.82, 72, OCHRE, SOOT) +
        fish(468, 80, 1.05, 20, OCHRE, SOOT, -1) +
        fish(524, 208, 1.25, -70, RUST) +
        fish(440, 330, 1.1, -10, OCHRE, SOOT) +
        ripples([[330, 390, 10, 9]], 6, BONE),
    ) +
    fineLines(
      stroke("M300 148 330 154M300 164 330 170M300 180 330 186", 6, BLOOD) +
        dots(
          [
            [314, 216],
            [312, 238],
            [306, 260],
            [298, 282],
            [284, 302],
          ],
          5.4,
          BLOOD,
        ) +
        stroke("M196 356Q240 366 280 344M178 338Q186 348 200 352", 4, CLAY) +
        dots(
          [
            [206, 130],
            [220, 106],
            [212, 80],
            [400, 160],
            [412, 184],
            [404, 210],
            [398, 268],
          ],
          5.4,
          CREAM,
        ) +
        ripples(
          [
            [130, 40, 4, 9],
            [20, 388, 4, 9],
          ],
          6,
          BONE,
        ),
    )
  );
};

export const TECHS = {
  "Fish Settlement": { seed: 130, draw: stiltHouses },
  Bait: { seed: 131, draw: wormOnThorn },
  "Fishing Hook": { seed: 132, draw: boneHook },
};
