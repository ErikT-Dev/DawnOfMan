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
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { farHerd, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";
import { sack } from "../trade_parts.mjs";

const chestOfGold = () => {
  const guard = (x, look, pelt) =>
    inPose("standing", {
      at: [x, 264],
      size: 0.82,
      look,
      skin: COAL,
      light: HIDE,
      pelt,
      hair: "short",
      arms: [
        [
          [-10, -40],
          [14, -14],
        ],
        [
          [26, -56],
          [48, -86],
        ],
      ],
    });
  const guards = [guard(62, 1, CREAM), guard(538, -1, CREAM)];
  const spear = (x) =>
    limb(
      [
        [x, 386, 9],
        [x, 60, 8],
      ],
      HIDE,
    ) +
    patch(
      `M${x} 14C${x + 18} 40 ${x + 14} 60 ${x} 74 ${x - 14} 60 ${x - 18} 40 ${x} 14Z`,
      "#8d8073",
      spray(x - 5, 36, 14, 22, CHALK, 1),
    );
  const heap = [
    [176, 196],
    [214, 200],
    [252, 198],
    [290, 201],
    [328, 198],
    [366, 200],
    [404, 196],
    [196, 172],
    [234, 172],
    [272, 174],
    [310, 172],
    [348, 174],
    [386, 172],
    [226, 150],
    [264, 148],
    [302, 149],
    [340, 148],
    [374, 152],
    [284, 126],
    [320, 126],
  ];
  const cup = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      patch(
        "M-24-40H24C24-14 12-2 5 2L6 22 18 30H-18L-6 22-5 2C-12-2-24-14-24-40Z",
        STRAW,
        spray(-8, -30, 18, 24, CHALK, 1) + spray(12, 20, 20, 20, HIDE, 0.7),
      ),
    );
  return (
    spray(300, 160, 240, 170, "#f0c080", 0.7) +
    farHerd([
      ["stag", 122, 48, 0.24],
      ["stag", 478, 48, 0.24, -1],
    ]) +
    hand(300, 28, 0.36, 0, BLOOD) +
    pigment(
      patch("M-10 378C150 368 440 370 610 380V420H-10Z", HIDE) +
        painted(guards) +
        spear(106) +
        spear(494) +
        patch(
          "M150 214C140 96 200 50 300 48S460 96 450 214Z",
          BLOOD,
          spray(250, 66, 120, 50, RUST, 1),
        ) +
        patch("M172 214C166 122 214 84 300 82S434 122 428 214Z", COAL) +
        heap
          .map(([x, y], k) =>
            shaded(
              oval(x, y, 21, 17, k % 4 === 1 ? STRAW : BRIGHT),
              spray(x - 6, y - 8, 18, 13, CHALK, 1) + spray(x + 6, y + 14, 20, 10, HIDE, 0.7),
            ),
          )
          .join("") +
        cup(222, 132, -20) +
        cup(382, 136, 22) +
        patch(
          "M144 208H456L444 382H156Z",
          BLOOD,
          spray(230, 230, 110, 60, RUST, 1) + spray(320, 390, 190, 60, SOOT, 0.9),
        ) +
        limbs(
          [
            [
              [196, 212, 23],
              [202, 376, 23],
            ],
            [
              [404, 212, 23],
              [398, 376, 23],
            ],
          ],
          BRIGHT,
        ) +
        limb(
          [
            [148, 214, 20],
            [452, 214, 20],
          ],
          BRIGHT,
        ) +
        patch("M264 210H336L328 276 300 292 272 276Z", STRAW, spray(288, 226, 30, 30, CHALK, 1)) +
        oval(300, 246, 10, 11, COAL),
    ) +
    fineLines(
      lined(guards) +
        dots(
          [
            [196, 240],
            [198, 270],
            [199, 300],
            [200, 330],
            [404, 240],
            [402, 270],
            [401, 300],
            [400, 330],
            [180, 214],
            [230, 214],
            [370, 214],
            [420, 214],
          ],
          5,
          HIDE,
        ) +
        stroke(
          "M226 340 246 322 266 340 286 322 306 340 326 322 346 340 366 322 380 336",
          6,
          OCHRE,
        ) +
        dots(
          [
            [150, 396],
            [240, 392],
            [360, 394],
            [450, 398],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const manOnTheSacks = () => {
  const sack = (x, y, colour, light, size = 1) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-14-50C-20-62-26-68-22-72H22C26-68 20-62 14-50 46-40 60-8 54 26 46 40-46 40-54 26-60-8-46-40-14-50Z",
        colour,
        spray(-18, -20, 40, 36, light, 1) + spray(24, 34, 60, 26, SOOT, 0.7),
      ) +
        limb(
          [
            [-15, -52, 9],
            [15, -52, 9],
          ],
          BLOOD,
        ),
    );
  const rich = inPose("sitting", {
    at: [214, 156],
    size: 0.74,
    skin: RED_OCHRE,
    light: STRAW,
    shade: BLOOD,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [34, -40],
        [52, -8],
      ],
      [
        [46, -76],
        [96, -86],
      ],
    ],
  });
  const trader = (x, colour, light, pelt) =>
    inPose("kneeling", {
      at: [x, 340],
      size: 0.58,
      look: -1,
      skin: colour,
      light,
      pelt,
      hair: "bun",
      chest: [44, -46],
      head: [84, -84],
      arms: [
        [
          [70, -20],
          [104, -4],
        ],
        [
          [76, -26],
          [112, -12],
        ],
      ],
    });
  const traders = [trader(560, CLAY, STRAW, BLOOD), trader(462, RUST, STRAW, OCHRE)];
  return (
    spray(210, 130, 240, 180, "#c98a2e", 0.5) +
    hand(44, 48, 0.5, -10, OCHRE) +
    farHerd([["stag", 360, 60, 0.24, -1]], CLAY, 0.6) +
    pigment(
      patch("M-10 372C150 360 440 366 610 376V420H-10Z", SOOT) +
        sack(148, 214, CLAY, STRAW) +
        sack(286, 214, BONE, CHALK) +
        sack(216, 226, OCHRE, CHALK) +
        sack(92, 284, BONE, CHALK) +
        sack(336, 286, OCHRE, STRAW) +
        sack(174, 294, HIDE, CLAY) +
        sack(258, 294, CREAM, CHALK) +
        sack(44, 360, OCHRE, STRAW) +
        sack(394, 362, CLAY, STRAW) +
        sack(130, 366, CREAM, CHALK) +
        sack(306, 366, BONE, CHALK) +
        sack(218, 370, RED_OCHRE, RUST) +
        painted(traders) +
        rich.paint +
        patch(
          "M204 14 214 30 226 10 238 30 250 14 250 40H204Z",
          BRIGHT,
          spray(222, 22, 24, 20, CHALK, 1),
        ) +
        shaded(oval(302, 88, 27, 26, BRIGHT), spray(294, 78, 22, 20, CHALK, 1)) +
        patch(
          "M448 130C480 142 540 142 574 128 562 158 540 164 510 164S460 156 448 130Z",
          RED_OCHRE,
        ) +
        patch("M508 62C536 70 548 96 542 128H508Z", CREAM),
    ) +
    fineLines(
      rich.lines +
        lined(traders) +
        oval(302, 88, 9, 9, HIDE) +
        ripples(
          [
            [430, 180, 5, 7],
            [452, 198, 4, 6],
          ],
          5,
          CREAM,
        ) +
        stroke("M506 58V136", 5, OCHRE) +
        strokes(
          [
            [78, 280, 26, 4],
            [246, 288, 26, 2],
            [290, 366, 28, 3],
            [116, 366, 26, 2],
          ],
          6,
          HIDE,
        ) +
        dots(
          [
            [440, 256],
            [500, 240],
            [560, 250],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const owlCoinAndBullCoin = () => {
  const silver = "#6d6157";
  const small = (x, y, colour, light) =>
    shaded(
      oval(x, y, 27, 25, colour),
      spray(x - 8, y - 9, 24, 20, light, 1) + spray(x + 8, y + 20, 26, 14, SOOT, 0.7),
    );
  return (
    spray(300, 130, 320, 150, "#f0dcae", 0.5) +
    hand(44, 44, 0.5, -10, BLOOD) +
    farHerd([["stag", 560, 52, 0.24, -1]]) +
    pigment(
      patch(
        "M-10 250C120 214 220 236 330 226 440 214 520 226 610 206V420H-10Z",
        BLOOD,
        spray(300, 390, 330, 90, SOOT, 0.9),
      ) +
        shaded(
          oval(170, 208, 146, 142, silver),
          spray(110, 140, 130, 110, "#d2c6b2", 1) + spray(230, 330, 130, 70, COAL, 0.8),
        ) +
        patch(
          "M96 104C126 122 214 122 244 104 256 150 254 226 224 280 204 308 136 308 116 280 86 226 84 150 96 104Z",
          CREAM,
          spray(150, 150, 70, 60, CHALK, 1) + spray(180, 300, 80, 50, CLAY, 0.7),
        ) +
        shaded(oval(138, 168, 27, 27, OCHRE)) +
        shaded(oval(202, 168, 27, 27, OCHRE)) +
        dots(
          [
            [138, 168],
            [202, 168],
          ],
          12,
          COAL,
        ) +
        patch("M170 176 184 200 170 224 156 200Z", HIDE) +
        shaded(
          oval(438, 226, 144, 140, BRIGHT),
          spray(380, 160, 130, 100, CHALK, 0.95) + spray(500, 340, 130, 70, HIDE, 0.9),
        ) +
        limb(
          [
            [392, 172, 27],
            [344, 166, 24],
            [326, 122, 8],
          ],
          CREAM,
        ) +
        limb(
          [
            [484, 172, 27],
            [532, 166, 24],
            [550, 122, 8],
          ],
          CREAM,
        ) +
        limbs(
          [
            [
              [392, 200, 22],
              [354, 214, 15],
            ],
            [
              [484, 200, 22],
              [522, 214, 15],
            ],
          ],
          HIDE,
        ) +
        patch(
          "M388 158C416 148 460 148 488 158 494 210 476 252 468 288 460 312 416 312 408 288 400 252 382 210 388 158Z",
          HIDE,
          spray(420, 176, 40, 50, CLAY, 1),
        ) +
        oval(438, 292, 30, 20, SOOT) +
        small(306, 366, BRIGHT, CHALK) +
        small(36, 376, OCHRE, CHALK) +
        small(568, 390, silver, CHALK) +
        limb(
          [
            [330, 30, 18],
            [500, 12, 18],
          ],
          OCHRE,
        ) +
        patch("M262 8 334 0 340 60 268 66Z", "#8d8073", spray(286, 18, 40, 24, CHALK, 1)),
    ) +
    fineLines(
      stroke(
        "M110 232 124 242 138 232 152 242 166 232 180 242 194 232 208 242 222 232M124 260 138 270 152 260 166 270 180 260 194 270 208 260",
        5,
        HIDE,
      ) +
        dots(around(26, 170, 208, 130, 126), 4.6, CREAM) +
        dots(around(26, 438, 226, 128, 124), 4.6, HIDE) +
        dots(
          [
            [416, 202],
            [460, 202],
          ],
          6.5,
          CREAM,
        ) +
        dots(
          [
            [428, 292],
            [448, 292],
          ],
          4.5,
          CLAY,
        ) +
        strokes(
          [
            [296, 84, -8, 18],
            [306, 86, 2, 20],
          ],
          6,
          RED_OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Treasury: { seed: 380, draw: chestOfGold },
  "Economic Power": { seed: 381, draw: manOnTheSacks },
  "Metal Coins": { seed: 382, draw: owlCoinAndBullCoin },
};
