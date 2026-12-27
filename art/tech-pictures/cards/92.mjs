import { face } from "../figures.mjs";
import { grazer, woolly } from "../flock.mjs";
import { dots, fill, fineLines, hand, oval, pigment, spray, stroke, strokes } from "../paint.mjs";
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
import { bulk, farHerd, grass, patch } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { puffs } from "../workshop_parts.mjs";

const patternedCloak = () => {
  const cloak = "M206 118C130 140 64 260 42 420H558C536 260 470 140 394 118 350 96 250 96 206 118Z";
  const inside = fill(cloak, COAL);
  const zigzag = (y, tall, step) =>
    `M20 ${y}${Array.from({ length: Math.ceil(580 / step) }, (unused, k) => `l${step / 2} ${-tall}l${step / 2} ${tall}`).join("")}`;
  const wearer = face({
    at: [300, 58],
    size: 1.32,
    isFront: true,
    skin: CLAY,
    light: STRAW,
    hair: "bun",
  });
  const child = face({
    at: [300, 296],
    size: 1.16,
    isFront: true,
    skin: RUST,
    light: STRAW,
    hair: "short",
  });
  return (
    spray(300, 220, 330, 220, "#c2662f", 0.6) +
    hand(50, 54, 0.6, -10, OCHRE) +
    farHerd(
      [
        ["stag", 124, 76, 0.28],
        ["stag", 500, 70, 0.28, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        cloak,
        CREAM,
        spray(300, 120, 260, 70, CHALK, 0.9) +
          spray(80, 400, 130, 130, CLAY, 0.7) +
          spray(520, 400, 130, 130, CLAY, 0.7),
      ) +
        within(
          inside,
          limb(
            [
              [20, 190, 32],
              [300, 178, 32],
              [580, 190, 32],
            ],
            RED_OCHRE,
          ) +
            limb(
              [
                [0, 300, 34],
                [300, 290, 34],
                [600, 300, 34],
              ],
              COAL,
            ) +
            limb(
              [
                [0, 396, 26],
                [600, 396, 26],
              ],
              OCHRE,
            ) +
            stroke(zigzag(256, 26, 58), 10, HIDE) +
            stroke(zigzag(362, 24, 58), 10, RED_OCHRE),
        ) +
        patch(
          "M300 176C250 230 226 330 226 420H374C374 330 350 230 300 176Z",
          SOOT,
          spray(300, 380, 80, 80, HIDE, 0.8),
        ) +
        limb(
          [
            [300, 330, 34],
            [300, 420, 84],
          ],
          RUST,
        ) +
        child.paint +
        limb(
          [
            [300, 84, 40],
            [300, 116, 46],
          ],
          CLAY,
        ) +
        bulk(
          [
            [
              [232, 108, 38],
              [262, 132, 44],
              [300, 142, 46],
              [338, 132, 44],
              [368, 108, 38],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: HIDE },
        ) +
        wearer.paint +
        limb(
          [
            [268, 176, 9],
            [336, 164, 9],
          ],
          CHALK,
        ) +
        oval(264, 177, 12, 11, CHALK),
    ) +
    fineLines(
      wearer.lines +
        child.lines +
        strokes(
          Array.from({ length: 8 }, (unused, k) => [
            236 + k * 17,
            104 + Math.sin(k / 2.3) * 26,
            4,
            18,
          ]),
          4,
          HIDE,
        ) +
        within(
          inside,
          dots(
            Array.from({ length: 13 }, (unused, k) => [
              40 + k * 44,
              184 - Math.sin((k + 1) / 4.4) * 4,
            ]),
            6,
            STRAW,
          ) +
            dots(
              Array.from({ length: 16 }, (unused, k) => [20 + k * 38, 296]),
              5,
              CREAM,
            ),
        ) +
        dots(
          [
            [40, 150],
            [70, 200],
            [30, 240],
            [560, 160],
            [530, 210],
            [572, 250],
            [90, 130],
            [500, 130],
          ],
          4.5,
          CHALK,
        ) +
        stroke("M282 374Q300 382 318 374", 5, CREAM),
    )
  );
};

const shearsInFleece = () => {
  const puffs = [
    [150, 210, 110],
    [190, 146, 110],
    [270, 118, 120],
    [360, 126, 120],
    [436, 168, 110],
    [466, 236, 100],
    [420, 300, 110],
    [330, 326, 116],
    [230, 316, 120],
    [160, 276, 110],
  ];
  const fleece = [
    [
      [190, 220, 190],
      [310, 220, 220],
      [410, 226, 180],
    ],
    ...puffs.map(([x, y, width]) => [
      [x, y, width],
      [x + 1, y, width],
    ]),
  ];
  const blade = (flip) =>
    placed(
      318,
      214,
      1.28,
      36 + flip * 12,
      patch(
        `M${-15 * flip} 14C${-20 * flip}-60 ${-12 * flip}-120 0-164 ${14 * flip}-110 ${14 * flip}-50 ${11 * flip} 14Z`,
        "#8d8073",
        spray(-4 * flip, -90, 12, 90, CHALK, 0.9) + spray(0, 14, 30, 30, SOOT, 0.7),
      ),
    );
  return (
    spray(300, 220, 300, 190, "#d8b088", 0.5) +
    "" +
    hand(42, 48, 0.56, -10, BLOOD) +
    pigment(
      patch("M-10 92 610 30V318L-10 384Z", EARTH, spray(300, 60, 300, 70, HIDE, 0.9)) +
        limbs(
          [
            [
              [-10, 118, 14],
              [610, 56, 14],
            ],
            [
              [-10, 360, 14],
              [610, 294, 14],
            ],
          ],
          OCHRE,
        ) +
        limbs(
          [
            [
              [-10, 142, 8],
              [610, 80, 8],
            ],
            [
              [-10, 336, 8],
              [610, 270, 8],
            ],
          ],
          BLOOD,
        ) +
        bulk(fleece, CREAM, { light: CHALK, shade: CLAY }) +
        limb(
          [
            [298, 232, 26],
            [232, 290, 26],
            [196, 336, 26],
            [226, 368, 26],
            [276, 334, 26],
            [326, 244, 26],
          ],
          "#6d6157",
        ) +
        limb(
          [
            [284, 246, 36],
            [232, 292, 34],
          ],
          BLOOD,
        ) +
        limb(
          [
            [322, 262, 36],
            [282, 324, 34],
          ],
          RED_OCHRE,
        ) +
        blade(-1) +
        blade(1) +
        placed(
          20,
          -34,
          1,
          0,
          limb(
            [
              [36, 226, 14],
              [36, 272, 16],
            ],
            CLAY,
          ) +
            patch("M4 268H68V290H4Z", CLAY) +
            strokes(
              [10, 22, 36, 50, 62].map((x) => [x, 290, 0, 26]),
              5,
              STRAW,
            ),
        ) +
        grazer(540, 354, 0.52, -1, CLAY, { light: STRAW, horns: CLAY }),
    ) +
    fineLines(
      stroke(
        [
          [150, 200],
          [196, 150],
          [262, 120],
          [180, 262],
          [250, 212],
          [210, 306],
          [350, 330],
          [416, 300],
          [452, 232],
          [408, 176],
          [390, 246],
          [330, 290],
          [140, 236],
        ]
          .map(([x, y]) => `M${x} ${y}q4-20 22-14t10 24q-12 8-18-4`)
          .join(""),
        5,
        CLAY,
      ) + dots([[314, 228]], 7, SOOT),
    )
  );
};

const threeSheep = () =>
  spray(300, 130, 340, 150, "#a8683c", 0.8) +
  hand(44, 48, 0.56, -10, OCHRE) +
  farHerd(
    [
      ["stag", 420, 62, 0.28],
      ["stag", 480, 74, 0.2],
      ["bison", 180, 60, 0.42],
    ],
    CLAY,
    0.6,
  ) +
  pigment(
    patch(
      "M-10 214C140 190 420 200 610 216V420H-10Z",
      BRIGHT,
      spray(200, 230, 260, 40, STRAW, 0.8) + spray(300, 410, 340, 70, HIDE, 0.8),
    ) +
      woolly(102, 208, 1.36, 1, CREAM) +
      woolly(286, 212, 1.36, 1, HIDE, { light: CLAY, shade: SOOT, curl: SOOT }) +
      woolly(470, 208, 1.36, 1, CREAM) +
      woolly(226, 348, 0.66, 1, CREAM) +
      limb(
        [
          [420, 420, 13],
          [416, 350, 13],
          [418, 318, 13],
          [440, 304, 12],
          [456, 322, 11],
          [450, 338, 9],
        ],
        EARTH,
      ),
  ) +
  fineLines(
    grass(4, 330, HIDE) +
      grass(9, 390, SOOT) +
      stroke("M410 380H426M410 366H426", 4, CREAM) +
      dots(
        [
          [330, 360],
          [344, 372],
          [360, 356],
        ],
        4,
        BLOOD,
      ),
  );

export const TECHS = {
  "Woolen Clothing": { seed: 271, draw: patternedCloak },
  Wool: { seed: 272, draw: shearsInFleece },
  Sheep: { seed: 273, draw: threeSheep },
};
