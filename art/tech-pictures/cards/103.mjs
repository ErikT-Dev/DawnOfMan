import { lined, painted } from "../figures.mjs";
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
import { bandsOn, bulk, farHerd, hairs, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";
import { sack } from "../trade_parts.mjs";

const cartOfSacks = () => {
  const donkey = [
    [
      [190, 214, 70],
      [140, 210, 66],
      [98, 206, 66],
    ],
    [
      [96, 194, 50],
      [66, 152, 36],
      [54, 134, 34],
    ],
    [
      [56, 130, 34],
      [34, 150, 26],
      [16, 166, 22],
    ],
    [
      [196, 220, 48],
      [204, 280, 22],
      [198, 350, 16],
    ],
    [
      [96, 220, 40],
      [94, 290, 19],
      [90, 350, 16],
    ],
  ];
  const sack = (x, y, size, colour, light = CHALK) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-14-52C-46-34-56 10-46 44-20 54 20 54 46 44 56 10 46-34 14-52Z",
        colour,
        spray(-14, -20, 34, 40, light, 0.9) + spray(20, 50, 64, 44, HIDE, 0.95),
      ) +
        bulk(
          [
            [
              [-20, -72, 15],
              [0, -58, 20],
              [20, -72, 15],
            ],
          ],
          colour,
          { light, shade: CLAY },
        ) +
        limb(
          [
            [-15, -52, 10],
            [15, -52, 10],
          ],
          BLOOD,
        ),
    );
  return (
    spray(330, 170, 320, 170, "#fbecc0", 0.7) +
    hand(48, 50, 0.54, -10, BLOOD) +
    farHerd([
      ["stag", 140, 60, 0.26],
      ["stag", 190, 72, 0.2],
    ]) +
    pigment(
      patch(
        "M-10 350C140 340 420 346 610 352V420H-10Z",
        HIDE,
        spray(300, 350, 330, 24, CLAY, 0.8),
      ) +
        limbs(
          [
            [
              [176, 224, 40],
              [172, 286, 19],
              [172, 348, 14],
            ],
            [
              [116, 224, 34],
              [122, 290, 17],
              [120, 348, 14],
            ],
          ],
          EARTH,
        ) +
        limb(
          [
            [222, 196, 11],
            [240, 240, 8],
            [234, 278, 14],
          ],
          COAL,
        ) +
        limbs(
          [
            [
              [56, 118, 15],
              [66, 84, 17],
              [72, 56, 6],
            ],
            [
              [46, 116, 14],
              [46, 82, 15],
              [40, 58, 5],
            ],
          ],
          EARTH,
        ) +
        bulk(donkey, COAL, { light: HIDE }) +
        limb(
          [
            [76, 118, 12],
            [96, 152, 16],
            [118, 178, 12],
          ],
          SOOT,
        ) +
        limb(
          [
            [70, 246, 11],
            [250, 262, 13],
            [330, 262, 14],
          ],
          CLAY,
        ) +
        limb(
          [
            [94, 158, 14],
            [88, 200, 15],
            [96, 238, 13],
          ],
          RED_OCHRE,
        ) +
        sack(442, 172, 1, HIDE, CLAY) +
        sack(344, 176, 0.98, CREAM) +
        sack(538, 176, 0.98, CREAM) +
        sack(396, 96, 0.94, CLAY, STRAW) +
        sack(494, 94, 0.94, CREAM) +
        patch(
          "M284 208H606V280H298Z",
          HIDE,
          spray(440, 210, 180, 24, CLAY, 1) + spray(440, 284, 180, 26, SOOT, 0.8),
        ) +
        shaded(
          oval(444, 298, 88, 88, RED_OCHRE),
          spray(414, 250, 80, 70, RUST, 1) + spray(480, 370, 90, 50, SOOT, 0.7),
        ) +
        oval(444, 298, 17, 17, CREAM),
    ) +
    fineLines(
      hairs(donkey.slice(0, 1), 5, 34, [8, 5], [HIDE, CLAY]) +
        oval(42, 134, 6, 5, CREAM) +
        dots([[40, 135]], 3, COAL) +
        oval(18, 166, 9, 9, BONE) +
        dots([[14, 164]], 2.4, COAL) +
        stroke("M412 218V378M476 218V378", 6, SOOT) +
        stroke("M386 256Q444 270 502 256M386 340Q444 326 502 340", 10, OCHRE) +
        dots(around(14, 444, 298, 77, 77), 4, CREAM) +
        dots([[444, 298]], 6, COAL) +
        strokes(
          [
            [322, 214, 2, 58],
            [366, 214, 0, 24],
            [524, 214, 0, 34],
            [566, 214, 0, 60],
          ],
          5,
          SOOT,
        ) +
        strokes(
          [
            [20, 376, 150, 2],
            [220, 380, 160, -2],
            [420, 394, 150, 0],
            [60, 396, 120, 1],
          ],
          6,
          SOOT,
        ) +
        bandsOn(
          [
            [93, 304, 0, 8],
            [91, 320, 0, 8],
            [202, 304, 0, 9],
            [200, 320, 0, 9],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [92, 178],
            [88, 200],
            [92, 222],
          ],
          4,
          CREAM,
        ),
    )
  );
};

const sledBehindDogs = () => {
  const dog = (x, y, size, coat, light, far) => {
    const body = [
      [
        [-54, 0, 40],
        [0, 2, 40],
        [46, -4, 46],
      ],
      [
        [52, -10, 36],
        [78, -34, 30],
      ],
      [
        [80, -36, 30],
        [106, -28, 17],
        [120, -26, 11],
      ],
      [
        [-54, 6, 32],
        [-86, 34, 15],
        [-112, 56, 10],
      ],
      [
        [50, 8, 28],
        [88, 30, 13],
        [116, 26, 9],
      ],
    ];
    return placed(
      x,
      y,
      size,
      -5,
      limbs(
        [
          [
            [-44, 8, 24],
            [-46, 44, 13],
            [-70, 66, 9],
          ],
          [
            [40, 8, 22],
            [52, 46, 12],
            [78, 60, 8],
          ],
        ],
        far,
      ) +
        bulk(
          [
            [
              [-66, -4, 18],
              [-96, -32, 20],
              [-82, -58, 7],
            ],
          ],
          coat,
          { light },
        ) +
        bulk(body, coat, { light }) +
        limbs(
          [
            [
              [72, -46, 15],
              [68, -72, 5],
            ],
            [
              [86, -48, 14],
              [88, -72, 5],
            ],
          ],
          coat,
        ) +
        limb(
          [
            [44, -24, 12],
            [54, -4, 13],
            [50, 18, 11],
          ],
          BLOOD,
        ) +
        oval(88, -38, 3.6, 3.4, coat === COAL ? CREAM : COAL) +
        oval(121, -28, 5, 4, coat === COAL ? CLAY : COAL),
    );
  };
  const load = "M34 262C38 190 64 130 122 122 190 114 252 128 268 182 276 214 278 240 278 262Z";
  return (
    spray(300, 90, 330, 130, "#a8683c", 0.55) +
    hand(48, 48, 0.54, -10, OCHRE) +
    farHerd([["stag", 392, 52, 0.24]], CLAY, 0.6) +
    pigment(
      patch(
        "M-10 190 90 110 160 170 260 70 360 170 440 108 610 200V260H-10Z",
        SOOT,
        spray(260, 80, 120, 60, HIDE, 0.9) + spray(480, 130, 120, 50, HIDE, 0.8),
      ) +
        patch("M222 108 260 70 300 110 282 116 266 104 244 120Z", CREAM) +
        patch("M404 134 440 108 480 128 456 132 442 126 424 140Z", CREAM) +
        patch(
          "M-10 236C140 214 300 240 440 220 510 212 570 222 610 228V420H-10Z",
          CREAM,
          spray(300, 260, 320, 50, CHALK, 1) + spray(200, 420, 360, 60, CLAY, 0.7),
        ) +
        dog(414, 210, 0.78, HIDE, CLAY, EARTH) +
        dog(456, 300, 1, COAL, HIDE, SOOT) +
        patch(
          load,
          BRIGHT,
          spray(120, 150, 100, 60, STRAW, 1) + spray(170, 270, 180, 50, HIDE, 0.9),
        ) +
        limbs(
          [
            [
              [88, 132, 15],
              [80, 196, 16],
              [78, 262, 15],
            ],
            [
              [162, 118, 15],
              [166, 190, 16],
              [166, 262, 15],
            ],
            [
              [232, 134, 15],
              [246, 196, 16],
              [248, 262, 15],
            ],
          ],
          BLOOD,
        ) +
        limbs(
          [
            [
              [52, 276, 17],
              [48, 344, 16],
            ],
            [
              [150, 276, 17],
              [148, 344, 16],
            ],
            [
              [240, 276, 17],
              [242, 344, 16],
            ],
          ],
          HIDE,
        ) +
        limb(
          [
            [-10, 274, 22],
            [140, 270, 23],
            [286, 270, 22],
          ],
          RED_OCHRE,
        ) +
        bulk(
          [
            [
              [0, 350, 22],
              [160, 354, 23],
              [274, 346, 22],
              [322, 306, 21],
              [324, 262, 20],
              [296, 246, 17],
            ],
          ],
          RED_OCHRE,
          { light: RUST },
        ),
    ) +
    fineLines(
      stroke("M322 270 500 296M322 262 446 206", 6, BLOOD) +
        dots(
          [
            [60, 90],
            [110, 50],
            [170, 100],
            [200, 40],
            [330, 60],
            [340, 120],
            [500, 50],
            [560, 90],
            [530, 150],
            [30, 150],
            [450, 60],
            [586, 40],
          ],
          5,
          CHALK,
        ) +
        stroke("M30 386H120M190 392H300M360 380H430M520 386 580 384M340 352 380 350", 6, CLAY) +
        strokes(
          [
            [100, 150, 40, -4],
            [180, 140, 40, 4],
            [100, 220, 44, 0],
            [186, 222, 40, 0],
          ],
          5,
          HIDE,
        ) +
        hairs(
          [
            [
              [402, 296, 40],
              [502, 292, 40],
            ],
          ],
          6,
          30,
          [-8, 3],
          [HIDE, CLAY],
        ),
    )
  );
};

const blockOverLogs = () => {
  const block = "M250 96C360 88 480 90 612 92V292C480 300 360 300 246 296 240 230 242 160 250 96Z";
  const log = (x) =>
    shaded(
      oval(x, 334, 38, 38, BRIGHT),
      spray(x - 12, 320, 34, 30, STRAW, 1) + spray(x + 10, 372, 40, 26, HIDE, 0.9),
    ) + dots([[x, 334]], 7, HIDE);
  const hauler = (x, y, skin, pelt) =>
    inPose("standing", {
      at: [x, y],
      size: 0.96,
      look: -1,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt,
      hair: skin === COAL ? "short" : "bun",
      chest: [34, -70],
      head: [62, -126],
      arms: [
        [
          [0, -40],
          [-34, -30],
        ],
        [
          [10, -30],
          [-26, -18],
        ],
      ],
      legs: [
        [
          [30, 60],
          [6, 112],
          [30, 124],
        ],
        [
          [-24, 62],
          [-66, 108],
          [-44, 124],
        ],
      ],
    });
  const haulers = [hauler(96, 254, COAL, OCHRE), hauler(192, 256, RUST, CREAM)];
  const guide = inPose("front", {
    at: [430, 56],
    size: 0.29,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [-44, -100],
        [-60, -150],
      ],
      [
        [50, -80],
        [96, -84],
      ],
    ],
  });
  return (
    spray(300, 180, 330, 200, "#c2662f", 0.65) +
    hand(44, 48, 0.54, -10, OCHRE) +
    farHerd(
      [
        ["stag", 142, 56, 0.26],
        ["stag", 200, 68, 0.2],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch("M-10 366C150 358 420 362 610 366V420H-10Z", SOOT) +
        [288, 372, 456, 540].map(log).join("") +
        log(620) +
        patch(
          block,
          BONE,
          spray(400, 90, 260, 50, CHALK, 1) + spray(430, 300, 300, 50, CLAY, 0.9),
        ) +
        patch("M248 94C360 86 480 88 612 90V126C480 122 360 122 246 130Z", CHALK) +
        limb(
          [
            [242, 214, 19],
            [420, 220, 20],
            [620, 216, 19],
          ],
          BLOOD,
        ) +
        limb(
          [
            [244, 214, 13],
            [150, 226, 13],
            [64, 230, 12],
            [20, 240, 11],
          ],
          OCHRE,
        ) +
        painted(haulers) +
        guide.paint,
    ) +
    fineLines(
      lined(haulers) +
        guide.lines +
        [288, 372, 456, 540]
          .map((x) =>
            around(9, x, 334, 24, 24)
              .map(([px, py]) => dots([[px, py]], 2.8, HIDE))
              .join(""),
          )
          .join("") +
        dots(
          [
            [300, 160],
            [350, 180],
            [420, 156],
            [520, 170],
            [570, 150],
            [310, 262],
            [390, 270],
            [470, 256],
            [550, 266],
          ],
          5,
          CLAY,
        ) +
        strokes(
          [
            [280, 209, 8, 12],
            [320, 211, 8, 12],
            [360, 213, 8, 12],
            [400, 214, 8, 12],
            [440, 214, 8, 12],
            [480, 213, 8, 12],
            [520, 212, 8, 12],
            [560, 211, 8, 12],
          ],
          5,
          OCHRE,
        ) +
        strokes(
          [
            [236, 330, -16, -8],
            [238, 350, -20, 2],
            [234, 312, -12, -14],
          ],
          6,
          CREAM,
        ) +
        stroke("M20 388H120M190 392H300M380 388H470", 5, HIDE),
    )
  );
};

export const TECHS = {
  Cart: { seed: 304, draw: cartOfSacks },
  Sled: { seed: 305, draw: sledBehindDogs },
  "Roller Logs": { seed: 306, draw: blockOverLogs },
};
