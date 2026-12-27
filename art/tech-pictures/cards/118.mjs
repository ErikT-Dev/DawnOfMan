import { lined, painted, person } from "../figures.mjs";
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
import { bulk, farHerd, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const shipUnderSunSail = () => {
  const helmsman = inPose("standing", {
    at: [98, 222],
    size: 0.56,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [-24, -36],
        [-30, 4],
      ],
      [
        [-10, -40],
        [-34, -12],
      ],
    ],
  });
  const dolphin = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      limb(
        [
          [-6, -14, 16],
          [-20, -46, 5],
        ],
        "#8d8073",
      ) +
        bulk(
          [
            [
              [-84, 26, 7],
              [-46, 4, 24],
              [0, -4, 38],
              [44, 12, 28],
              [76, 34, 9],
            ],
            [
              [-82, 26, 7],
              [-104, 16, 12],
            ],
            [
              [-82, 26, 7],
              [-92, 48, 11],
            ],
          ],
          "#a89c8c",
          { light: CHALK, shade: SOOT },
        ) +
        oval(48, 12, 4, 4, COAL),
    );
  return (
    spray(290, 150, 300, 170, "#b0784a", 0.6) +
    hand(560, 52, 0.52, 8, OCHRE) +
    farHerd([["stag", 40, 96, 0.22]], CLAY, 0.55) +
    pigment(
      limb(
        [
          [282, 6, 15],
          [282, 292, 19],
        ],
        HIDE,
      ) +
        limb(
          [
            [120, 58, 17],
            [280, 48, 21],
            [448, 58, 17],
          ],
          HIDE,
        ) +
        patch(
          "M136 66C226 54 344 54 432 66 454 130 450 190 428 238 330 252 230 252 136 238 160 180 160 124 136 66Z",
          CREAM,
          spray(220, 100, 110, 70, CHALK, 1) + spray(400, 210, 80, 90, CLAY, 0.8),
        ) +
        shaded(oval(292, 150, 46, 46, RED_OCHRE), spray(280, 134, 36, 32, RUST, 1)) +
        helmsman.paint +
        bulk(
          [
            [
              [24, 236, 16],
              [70, 286, 42],
              [170, 312, 72],
              [300, 314, 74],
              [400, 288, 52],
              [452, 220, 32],
              [462, 146, 23],
              [492, 104, 19],
              [520, 118, 9],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: HIDE },
        ) +
        limb(
          [
            [66, 210, 11],
            [38, 300, 12],
            [16, 390, 26],
          ],
          CREAM,
        ) +
        patch(
          "M-10 338C40 326 90 350 150 338S270 330 330 342 440 330 500 342 580 334 612 340V420H-10Z",
          BLOOD,
          spray(300, 340, 320, 26, RUST, 0.9),
        ) +
        dolphin(526, 270, 0.92, -14) +
        dolphin(566, 364, 0.6, 6),
    ) +
    fineLines(
      helmsman.lines +
        strokes(
          around(12, 292, 150, 62, 62).map(([x, y]) => [x, y, (x - 292) * 0.3, (y - 150) * 0.3]),
          9,
          RED_OCHRE,
        ) +
        dots(
          [
            [120, 296],
            [160, 304],
            [200, 309],
            [240, 311],
            [280, 311],
            [320, 309],
            [360, 302],
          ],
          8,
          BLOOD,
        ) +
        ripples(
          [
            [20, 366, 5],
            [210, 372, 5],
            [420, 370, 3],
            [90, 394, 5],
            [300, 396, 6],
          ],
          6,
          CREAM,
        ) +
        stroke("M140 238 92 270M430 238 440 262M282 10 132 56M282 10 440 56", 4, STRAW),
    )
  );
};

const ribsOnTheShore = () => {
  const builder = (x, y, size, look, pelt, arms) =>
    inPose("standing", {
      at: [x, y],
      size,
      look,
      skin: COAL,
      light: HIDE,
      pelt,
      hair: "short",
      arms,
    });
  const crew = [
    builder(48, 300, 0.64, 1, OCHRE, [
      [
        [30, -80],
        [54, -120],
      ],
      [
        [36, -76],
        [64, -112],
      ],
    ]),
    builder(554, 300, 0.64, -1, BLOOD, [
      [
        [30, -50],
        [66, -44],
      ],
      [
        [30, -40],
        [64, -30],
      ],
    ]),
    builder(300, 88, 0.42, 1, BLOOD, [
      [
        [-30, -60],
        [-44, -100],
      ],
      [
        [36, -76],
        [62, -112],
      ],
    ]),
  ];
  const ribs = [130, 180, 232, 368, 420, 470, 300];
  return (
    spray(300, 210, 300, 170, "#c88a58", 0.45) +
    hand(44, 46, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 548, 66, 0.26, -1],
      ["stag", 494, 76, 0.2, -1],
    ]) +
    pigment(
      patch("M-10 384C150 376 440 378 610 386V420H-10Z", CLAY) +
        limbs(
          [
            [
              [214, 270, 20],
              [160, 390, 24],
            ],
            [
              [214, 290, 20],
              [252, 390, 24],
            ],
            [
              [386, 270, 20],
              [440, 390, 24],
            ],
            [
              [386, 290, 20],
              [348, 390, 24],
            ],
          ],
          SOOT,
        ) +
        limbs(
          ribs.map((x) => [
            [x + (x - 300) * 0.1 + 14, 122, 12],
            [x + 10, 200, 14],
            [300 + (x - 300) * 0.8, 268, 14],
          ]),
          HIDE,
        ) +
        ribs
          .map((x) =>
            bulk(
              [
                [
                  [x + (x - 300) * 0.14, 104, 17],
                  [x, 190, 21],
                  [300 + (x - 300) * 0.7, 282, 21],
                ],
              ],
              CLAY,
              { light: STRAW, shade: HIDE },
            ),
          )
          .join("") +
        bulk(
          [
            [
              [52, 74, 18],
              [70, 170, 28],
              [150, 262, 34],
              [300, 300, 42],
              [450, 262, 34],
              [530, 170, 28],
              [548, 74, 18],
            ],
          ],
          BLOOD,
          { light: RUST, shade: SOOT },
        ) +
        limb(
          [
            [62, 126, 15],
            [180, 152, 15],
            [300, 160, 15],
            [420, 152, 15],
            [538, 126, 15],
          ],
          BRIGHT,
        ) +
        limb(
          [
            [96, 200, 17],
            [180, 250, 17],
            [300, 268, 17],
          ],
          OCHRE,
        ) +
        limb(
          [
            [470, 254, 15],
            [606, 264, 15],
          ],
          OCHRE,
        ) +
        painted(crew) +
        limbs(
          [
            [
              [78, 220, 7],
              [104, 216, 7],
            ],
          ],
          HIDE,
        ) +
        limb(
          [
            [108, 204, 18],
            [108, 228, 18],
          ],
          "#6d6157",
        ) +
        limb(
          [
            [328, 40, 6],
            [344, 38, 6],
          ],
          HIDE,
        ) +
        limb(
          [
            [346, 32, 12],
            [346, 46, 12],
          ],
          "#6d6157",
        ) +
        patch(
          "M274 350H326C330 376 320 390 300 392 280 390 270 376 274 350Z",
          COAL,
          spray(288, 358, 20, 16, HIDE, 1),
        ),
    ) +
    fineLines(
      lined(crew) +
        dots(
          [
            [92, 214],
            [150, 262],
            [220, 290],
            [300, 302],
            [380, 290],
            [450, 262],
            [508, 214],
          ],
          5,
          CREAM,
        ) +
        stroke("M290 340q-8-12 0-22M310 340q8-12 0-22", 6, "#6d6157") +
        strokes(
          [
            [20, 398, 60, -2],
            [120, 400, 40, 0],
            [470, 400, 70, -2],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const stripedSail = () => {
  const cloth = fill(
    "M76 46C210 30 390 30 520 46 600 130 600 236 548 322 400 342 220 342 86 322 138 236 136 130 76 46Z",
    COAL,
  );
  const stripes = Array.from({ length: 9 }, (unused, k) => {
    const x = 60 + k * 61;
    return stroke(
      `M${x} 20C${x + 58} 130 ${x + 58} 240 ${x + 8} 350`,
      63,
      k % 2 === 0 ? RED_OCHRE : CREAM,
    );
  }).join("");
  const climber = person({
    hip: [44, 214],
    chest: [36, 160],
    head: [48, 120],
    size: 0.62,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [62, 140],
        [58, 100],
      ],
      [
        [60, 156],
        [54, 130],
      ],
    ],
    legs: [
      [
        [70, 226],
        [46, 256],
        [58, 262],
      ],
      [
        [60, 240],
        [36, 274],
        [50, 280],
      ],
    ],
  });
  const gull = (x, y, size) =>
    placed(
      x,
      y,
      size,
      -8,
      limbs(
        [
          [
            [-30, 4, 5],
            [-10, -8, 9],
            [2, 4, 11],
          ],
          [
            [2, 4, 11],
            [18, -10, 9],
            [38, -2, 5],
          ],
          [
            [-8, 6, 9],
            [16, 8, 11],
          ],
        ],
        CHALK,
      ),
    );
  return (
    spray(300, 160, 330, 190, "#fbecc0", 0.6) +
    pigment(
      limb(
        [
          [306, -20, 24],
          [306, 384, 26],
        ],
        EARTH,
      ) +
        within(
          cloth,
          stripes +
            spray(230, 150, 130, 130, CHALK, 0.6) +
            spray(520, 260, 110, 150, COAL, 0.75) +
            spray(100, 300, 90, 90, COAL, 0.5),
        ) +
        bulk(
          [
            [
              [44, 36, 22],
              [300, 22, 28],
              [556, 36, 22],
            ],
          ],
          HIDE,
          { light: CLAY, shade: SOOT },
        ) +
        patch(
          "M60 366C200 380 420 380 560 366L520 420H100Z",
          EARTH,
          spray(300, 370, 240, 20, CLAY, 1),
        ) +
        patch(
          "M-10 392C60 380 110 402 170 392S300 384 360 396 480 384 540 394 590 388 612 392V420H-10Z",
          BLOOD,
        ) +
        stroke("M52 40 28 372M556 40 588 372", 6, SOOT) +
        climber.paint +
        gull(560, 92, 0.7) +
        gull(576, 196, 0.5),
    ) +
    fineLines(
      climber.lines +
        stroke("M88 324 104 372M546 324 530 372", 6, SOOT) +
        strokes(
          [
            [110, 34, 6, 18],
            [180, 28, 5, 18],
            [250, 25, 3, 18],
            [360, 25, -2, 18],
            [430, 28, -4, 18],
            [500, 34, -5, 18],
          ],
          6,
          STRAW,
        ) +
        dots(
          [
            [130, 384],
            [190, 388],
            [250, 390],
            [360, 390],
            [420, 388],
            [480, 384],
          ],
          5,
          STRAW,
        ) +
        ripples(
          [
            [10, 402, 4],
            [200, 406, 5],
            [430, 404, 4],
          ],
          5,
          CREAM,
        ),
    )
  );
};

export const TECHS = {
  Sailboat: { seed: 353, draw: shipUnderSunSail },
  Shipyard: { seed: 354, draw: ribsOnTheShore },
  Sail: { seed: 355, draw: stripedSail },
};
