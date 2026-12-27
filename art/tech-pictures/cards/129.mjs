import { aurochs, ground } from "../background.mjs";
import { face, lined, painted } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  H,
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
import { bulk, farHerd, grass, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const cityOnTheMound = () => {
  const tower = (x, y, w, h, colour, light) =>
    patch(
      `M${x - w / 2} ${y}H${x - w / 6}V${y + 12}H${x + w / 6}V${y}H${x + w / 2}V${y + h}H${x - w / 2}Z`,
      colour,
      spray(x - w * 0.25, y + h * 0.3, w * 0.5, h * 0.5, light, 1) +
        spray(x + w * 0.4, y + h, w * 0.6, h * 0.5, SOOT, 0.7),
    );
  const home = (x, y, wall, roof) =>
    patch(
      `M${x - 24} ${y}H${x + 24}V${y + 60}H${x - 24}Z`,
      wall,
      spray(x - 8, y + 10, 24, 30, CHALK, 0.9),
    ) +
    patch(
      `M${x - 34} ${y + 4} ${x} ${y - 32} ${x + 34} ${y + 4}Z`,
      roof,
      spray(x - 8, y - 14, 20, 14, RUST, 0.8),
    ) +
    oval(x, y + 24, 7, 9, COAL);
  return (
    spray(300, 120, 300, 150, "#f0dcae", 0.6) +
    hand(48, 48, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 548, 62, 0.24, -1],
      ["bison", 60, 180, 0.5],
    ]) +
    pigment(
      patch(
        "M-10 420C40 330 90 262 150 248H450C520 262 560 330 610 420Z",
        HIDE,
        spray(220, 280, 160, 60, CLAY, 1) + spray(440, 400, 200, 60, SOOT, 0.8),
      ) +
        limb(
          [
            [300, 38, 7],
            [300, 6, 6],
          ],
          SOOT,
        ) +
        patch("M302 4C326 14 340 0 364 8L356 32C338 26 322 38 302 30Z", RED_OCHRE) +
        tower(300, 38, 74, 150, STRAW, CHALK) +
        home(222, 112, CREAM, BLOOD) +
        home(378, 112, CREAM, RED_OCHRE) +
        home(172, 150, BONE, RED_OCHRE) +
        home(428, 150, BONE, BLOOD) +
        home(262, 154, BONE, HIDE) +
        home(342, 154, CREAM, BLOOD) +
        patch(
          "M116 196H140V208H164V196H188V208H212V196H236V208H364V196H388V208H412V196H436V208H460V196H484V286H116Z",
          OCHRE,
          spray(200, 210, 110, 40, CHALK, 0.8) + spray(400, 290, 130, 40, HIDE, 0.9),
        ) +
        tower(110, 160, 66, 136, CLAY, STRAW) +
        tower(490, 160, 66, 136, CLAY, STRAW) +
        tower(246, 184, 48, 112, CLAY, STRAW) +
        tower(354, 184, 48, 112, CLAY, STRAW) +
        patch("M272 292V240C278 212 322 212 328 240V292Z", COAL) +
        patch(
          "M276 290H324C330 330 352 370 384 420H252C276 370 280 330 276 290Z",
          STRAW,
          spray(300, 320, 50, 60, CHALK, 0.8),
        ) +
        limbs(
          [
            [
              [60, 342, 17],
              [160, 326, 15],
              [252, 326, 11],
            ],
            [
              [20, 388, 19],
              [130, 372, 18],
              [240, 372, 13],
            ],
          ],
          BRIGHT,
        ) +
        limbs(
          [
            [
              [350, 326, 11],
              [440, 326, 15],
              [540, 342, 17],
            ],
            [
              [378, 372, 13],
              [470, 372, 18],
              [582, 388, 19],
            ],
          ],
          BLOOD,
        ),
    ) +
    fineLines(
      dots(
        [
          [300, 78],
          [284, 106],
          [316, 106],
          [110, 204],
          [490, 204],
          [246, 222],
          [354, 222],
        ],
        6,
        SOOT,
      ) +
        strokes(
          [
            [60, 338, 0, -12],
            [96, 332, 0, -12],
            [132, 326, 0, -12],
            [168, 322, 0, -12],
            [204, 320, 0, -12],
            [390, 320, 0, -12],
            [426, 322, 0, -12],
            [462, 324, 0, -12],
            [498, 330, 0, -12],
            [534, 336, 0, -12],
          ],
          5,
          SOOT,
        ) +
        dots(
          [
            [140, 230],
            [172, 244],
            [204, 228],
            [398, 228],
            [430, 244],
            [460, 230],
          ],
          4.5,
          HIDE,
        ) +
        aurochs(300, 356, 0.42, HIDE),
    )
  );
};

const palaceWithRoofGarden = () => {
  const column = (x) =>
    patch(
      `M${x - 15} 176H${x + 15}L${x + 12} 292H${x - 12}Z`,
      CREAM,
      spray(x - 6, 220, 10, 70, CHALK, 1) + spray(x + 14, 240, 10, 70, CLAY, 0.9),
    ) +
    limb(
      [
        [x - 17, 172, 15],
        [x + 17, 172, 15],
      ],
      BRIGHT,
    ) +
    limb(
      [
        [x - 16, 296, 13],
        [x + 16, 296, 13],
      ],
      CLAY,
    );
  const palm = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [0, 0, 13],
          [3, -34, 10],
          [0, -66, 9],
        ],
        CLAY,
      ) +
        limbs(
          [-2.9, -2.3, -1.57, -0.85, -0.25].map((turn) => [
            [0, -66, 9],
            [Math.cos(turn) * 28, -72 + Math.sin(turn) * 26, 11],
            [Math.cos(turn) * 48, -54 + Math.sin(turn) * 22, 4],
          ]),
          COAL,
        ),
    );
  const guard = (x, look) =>
    inPose("standing", {
      at: [x, 334],
      size: 0.44,
      look,
      skin: COAL,
      light: HIDE,
      pelt: OCHRE,
      hair: "short",
      arms: [
        [
          [10, -40],
          [30, -20],
        ],
        [
          [30, -56],
          [48, -80],
        ],
      ],
    });
  const guards = [guard(66, 1), guard(534, -1)];
  return (
    spray(300, 90, 320, 130, "#c2562f", 0.7) +
    hand(36, 40, 0.4, -10, OCHRE) +
    hand(564, 40, 0.4, 10, OCHRE, -1) +
    pigment(
      palm(110, 110, 0.86) +
        palm(180, 112, 0.7) +
        palm(420, 112, 0.7) +
        palm(490, 110, 0.86) +
        patch(
          "M216 58H384V170H216Z",
          OCHRE,
          spray(260, 80, 80, 50, CHALK, 0.9) + spray(370, 160, 60, 50, HIDE, 0.7),
        ) +
        limb(
          [
            [208, 54, 18],
            [392, 54, 18],
          ],
          CREAM,
        ) +
        shaded(oval(300, 98, 27, 26, RED_OCHRE), spray(292, 90, 20, 18, RUST, 1)) +
        patch("M26 164H574V304H26Z", COAL) +
        limb(
          [
            [24, 124, 30],
            [576, 124, 30],
          ],
          STRAW,
        ) +
        limb(
          [
            [20, 154, 24],
            [580, 154, 24],
          ],
          BRIGHT,
        ) +
        [54, 116, 178, 422, 484, 546].map(column).join("") +
        patch(
          "M238 306V214C246 172 354 172 362 214V306Z",
          BRIGHT,
          spray(280, 214, 50, 50, CHALK, 1) + spray(340, 300, 50, 40, HIDE, 0.8),
        ) +
        [
          [4, 304, 596, BONE],
          [-10, 332, 610, CLAY],
          [-10, 360, 610, BONE],
          [-10, 388, 610, CLAY],
        ]
          .map(([x, y, end, colour]) =>
            patch(
              `M${x} ${y}H${end}V${y + 30}H${x}Z`,
              colour,
              spray(300, y + 4, 280, 12, CHALK, 0.7),
            ),
          )
          .join("") +
        patch("M262 304H338L372 420H228Z", BLOOD, spray(290, 330, 50, 60, RUST, 0.9)) +
        painted(guards),
    ) +
    fineLines(
      lined(guards) +
        strokes(
          around(10, 300, 98, 1, 1).map(([x, y]) => [
            300 + (x - 300) * 33,
            98 + (y - 98) * 32,
            (x - 300) * 11,
            (y - 98) * 11,
          ]),
          5,
          BLOOD,
        ) +
        strokes(
          [
            [87, 278, 0, -110],
            [513, 278, 0, -110],
          ].map(([x]) => [x, 372, 0, -118]),
          5,
          CREAM,
        ) +
        stroke(
          "M50 128 70 118 90 128 110 118 130 128 150 118 170 128 190 118M410 128 430 118 450 128 470 118 490 128 510 118 530 128 550 118",
          5,
          BLOOD,
        ) +
        dots(
          [
            [270, 232],
            [300, 226],
            [330, 232],
            [270, 262],
            [330, 262],
            [300, 256],
          ],
          5,
          HIDE,
        ) +
        dots(
          [
            [256, 400],
            [262, 370],
            [270, 340],
            [344, 400],
            [338, 370],
            [330, 340],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const lionThrone = () => {
  const lion = [
    [
      [286, 268, 88],
      [214, 258, 92],
      [166, 244, 88],
    ],
    [
      [160, 236, 80],
      [130, 214, 66],
    ],
    [
      [134, 212, 62],
      [104, 222, 44],
      [86, 232, 32],
    ],
    [
      [176, 280, 46],
      [164, 330, 32],
      [160, 372, 26],
      [136, 384, 20],
    ],
    [
      [222, 286, 46],
      [222, 334, 30],
      [222, 374, 24],
      [200, 384, 19],
    ],
  ];
  const side = (flip) => ({
    paint: placed(
      flip === 1 ? 0 : 600,
      0,
      1,
      0,
      softly(lion, "#1c100b", 12) +
        limb(
          [
            [200, 288, 40],
            [198, 340, 26],
            [192, 380, 20],
          ],
          "#7a4a20",
        ) +
        bulk(lion, OCHRE, {
          light: STRAW,
          shade: "#8a4a1e",
          more: spray(170, 220, 44, 70, "#8a3a18", 0.95),
        }) +
        fill("M132 184C128 168 138 158 150 166 158 172 156 186 148 192Z", "#8a3a18"),
      flip,
    ),
    lines: placed(
      flip === 1 ? 0 : 600,
      0,
      1,
      0,
      strokes(tufts(3, 44, 140, 186, 56, 96, 9, 16), 3.4, "#5e2410") +
        strokes(tufts(8, 20, 144, 190, 50, 90, 8, 15), 3, STRAW) +
        strokes(tufts(12, 9, 200, 232, 14, 46, 9, 3), 2.4, "#8a4a1e") +
        oval(112, 210, 6, 4.4, CREAM) +
        dots([[110, 211]], 3, COAL) +
        fill("M70 224C76 218 86 220 88 226L78 234Z", COAL) +
        stroke("M76 238C86 246 98 246 106 240", 3.4, SOOT) +
        stroke("M92 236 74 246M96 240 80 252", 2, CREAM) +
        stroke("M130 380 130 388M140 380 140 390M196 380 196 388M206 380 206 390", 3, SOOT),
      flip,
    ),
  });
  const lions = [side(1), side(-1)];
  const cloak =
    "M262 150C282 140 318 140 338 150 368 168 380 220 392 280 400 320 404 352 398 372L360 362 330 378 300 364 268 378 240 362 202 372C196 350 200 320 208 280 220 220 232 168 262 150Z";
  const head = face({
    at: [300, 106],
    size: 1.22,
    isFront: true,
    skin: "#a4482a",
    light: "#e08a50",
    hair: "long",
  });
  const spike = (x, toX, toY) =>
    limb(
      [
        [x, 72, 15],
        [(x + toX) / 2, (72 + toY) / 2 + 4, 11],
        [toX, toY, 5],
      ],
      CHALK,
    );
  const bower = (x, look, skin, pelt) =>
    placed(
      x,
      384,
      0.95,
      0,
      limbs(
        [
          [
            [-22, -20, 30],
            [6, -34, 30],
            [26, -20, 24],
          ],
          [
            [-22, -16, 24],
            [4, 0, 16],
            [-30, 6, 12],
          ],
          [
            [22, -20, 13],
            [42, -8, 10],
            [58, 4, 8],
          ],
        ],
        skin,
      ) +
        `<circle cx="42" cy="-20" r="12" fill="${skin}"/>` +
        fill("M50-30C40-40 24-34 26-20 26-12 34-10 38-14 42-20 48-24 50-30Z", COAL) +
        limb(
          [
            [-24, -20, 32],
            [-8, -30, 32],
          ],
          pelt,
        ),
      look,
    );
  return (
    spray(300, 170, 250, 220, "#d8944a", 0.8) +
    farHerd(
      [
        ["bison", 76, 66, 0.62],
        ["bison", 520, 66, 0.62, -1],
        ["stag", 150, 92, 0.2],
        ["stag", 452, 92, 0.2, -1],
      ],
      "#b87a4a",
      0.6,
    ) +
    hand(40, 146, 0.46, -10, RUST) +
    hand(562, 146, 0.46, 10, RUST) +
    pigment(
      ground(394, "#8a6238") +
        painted(lions) +
        `<g filter="url(#melt)" opacity=".8">${fill(cloak, SOOT, 'stroke="#3a1c12" stroke-width="14"')}</g>` +
        patch(
          cloak,
          CREAM,
          spray(300, 380, 120, 70, "#a4744a", 0.8) + spray(300, 250, 34, 130, "#a4744a", 0.7),
        ) +
        patch(
          "M276 166 324 166 334 366 300 358 266 368Z",
          BLOOD,
          spray(300, 200, 30, 80, RUST, 0.8),
        ) +
        head.paint +
        [
          [262, 236, 26],
          [280, 268, 14],
          [300, 300, 4],
          [320, 332, 14],
          [338, 364, 26],
        ]
          .map((ray) => spike(...ray))
          .join("") +
        limb(
          [
            [256, 80, 18],
            [300, 66, 20],
            [344, 80, 18],
          ],
          OCHRE,
        ) +
        bower(58, 1, "#c2562f", CREAM) +
        bower(542, -1, "#c2562f", STRAW),
    ) +
    fineLines(
      lined(lions) +
        head.lines +
        within(
          fill(cloak, COAL),
          strokes(
            tufts(21, 34, 212, 170, 180, 190, 0, 15).filter(([x]) => x < 262 || x > 338),
            5,
            SOOT,
          ),
        ) +
        dots(
          [
            [272, 158],
            [280, 168],
            [291, 174],
            [303, 175],
            [314, 172],
            [323, 165],
            [330, 156],
          ],
          5,
          CHALK,
        ) +
        dots(
          [
            [272, 76],
            [290, 70],
            [310, 70],
            [328, 76],
          ],
          4,
          BLOOD,
        ) +
        stroke(
          "M284 204 300 214 316 204M282 236 300 246 318 236M280 268 300 278 320 268M278 300 300 310 322 300",
          4,
          OCHRE,
        ) +
        grass(5, 400, "#c9a26a"),
    )
  );
};

export const TECHS = {
  "City State": { seed: 386, draw: cityOnTheMound },
  Palace: { seed: 387, draw: palaceWithRoofGarden },
  Monarchy: { seed: 388, draw: lionThrone },
};
