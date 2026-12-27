import { painted, lined } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  pigment,
  shaded,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, limbs, within, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { ox } from "../beasts.mjs";

const hen = (x, y, size, look, colour, dark) => ({
  paint: placed(
    x,
    y,
    size,
    0,
    rimmed(
      [
        [0, 30, 7],
        [0, 62, 6],
        [14, 64, 5],
      ],
      "#e0a030",
      COAL,
      4,
    ) +
      rimmedLimbs(
        [
          [
            [-46, -34, 22],
            [-30, 0, 48],
            [10, 6, 58],
            [34, -14, 38],
            [42, -48, 26],
          ],
          [
            [-52, -44, 12],
            [-36, -14, 30],
          ],
        ],
        colour,
        COAL,
        8,
      ) +
      rimmed(
        [
          [56, -48, 9],
          [70, -44, 4],
        ],
        "#f0b030",
        COAL,
        5,
      ) +
      rimmed(
        [
          [34, -66, 10],
          [44, -70, 11],
          [52, -64, 8],
        ],
        "#c8281a",
        COAL,
        5,
      ),
    look,
  ),
  lines: placed(
    x,
    y,
    size,
    0,
    oval(46, -50, 4, 4, COAL) + stroke("M-26 0Q0 34 26 6M-14-2Q2 18 16 2", 5, dark),
    look,
  ),
});

const proudRooster = () => {
  const plumes = [
    [
      [
        [190, 246, 30],
        [120, 200, 32],
        [64, 226, 26],
        [44, 290, 8],
      ],
      "#a4281a",
    ],
    [
      [
        [190, 236, 30],
        [120, 150, 36],
        [48, 158, 28],
        [20, 226, 8],
      ],
      "#17100c",
    ],
    [
      [
        [196, 222, 30],
        [140, 104, 38],
        [66, 82, 30],
        [18, 140, 8],
      ],
      "#1f7a78",
    ],
    [
      [
        [206, 212, 28],
        [176, 70, 36],
        [112, 28, 30],
        [50, 50, 8],
      ],
      "#17100c",
    ],
    [
      [
        [216, 210, 24],
        [214, 60, 30],
        [170, 18, 24],
        [122, 12, 7],
      ],
      "#1f7a78",
    ],
  ];
  const chest = [
    [
      [190, 232, 78],
      [250, 240, 122],
      [306, 212, 96],
      [330, 150, 58],
      [336, 112, 48],
    ],
  ];
  const hens = [
    hen(506, 236, 0.95, -1, "#f4ecd8", "#a4562c"),
    hen(430, 118, 0.6, -1, "#17100c", "#c98a2e"),
  ];
  return (
    spray(250, 210, 300, 210, "#e0a050", 0.6) +
    pigment(
      plumes.map(([points, colour]) => rimmed(points, colour, "#f0dcb0", 7)).join("") +
        rimmedLimbs(
          [
            [
              [236, 290, 34],
              [232, 330, 13],
              [230, 368, 11],
            ],
            [
              [278, 288, 34],
              [284, 330, 13],
              [286, 368, 11],
            ],
            [
              [230, 368, 11],
              [258, 376, 8],
            ],
            [
              [230, 368, 11],
              [208, 378, 8],
            ],
            [
              [286, 368, 11],
              [314, 376, 8],
            ],
            [
              [286, 368, 11],
              [264, 380, 8],
            ],
          ],
          "#e8a828",
        ) +
        shaded(
          rimmedLimbs(chest, "#c2562f", COAL, 10),
          spray(330, 150, 70, 90, "#f8d060", 1) + spray(250, 290, 90, 50, "#5a1a10", 0.8),
        ) +
        rimmed(
          [
            [196, 222, 44],
            [246, 246, 58],
            [286, 250, 30],
          ],
          "#17100c",
          "#f0dcb0",
          6,
        ) +
        rimmedLimbs(
          [
            [
              [314, 86, 20],
              [308, 70, 16],
            ],
            [
              [330, 82, 22],
              [330, 58, 18],
            ],
            [
              [346, 84, 20],
              [352, 62, 16],
            ],
            [
              [354, 134, 17],
              [356, 160, 20],
            ],
          ],
          "#d0281a",
        ) +
        rimmed(
          [
            [358, 108, 20],
            [388, 116, 6],
          ],
          "#f0b030",
          COAL,
          7,
        ) +
        painted(hens) +
        limb(
          [
            [416, 356, 40],
            [480, 366, 48],
            [560, 356, 40],
          ],
          "#c98a2e",
        ) +
        [450, 486, 522]
          .map(
            (x, k) =>
              oval(x, 344 - (k % 2) * 6, 21, 17, COAL) +
              oval(x, 344 - (k % 2) * 6, 17, 13, "#fbf4e2"),
          )
          .join("") +
        hen(368, 344, 0.32, 1, "#f8d048", "#a4562c").paint,
    ) +
    fineLines(
      oval(342, 104, 8, 7, CREAM) +
        oval(344, 104, 4, 4, COAL) +
        lined(hens) +
        strokes(tufts(4, 30, 410, 352, 150, 24, 22, 8), 3, "#f8dc88") +
        strokes(
          [
            [300, 170, 8, 20],
            [322, 178, 4, 22],
            [342, 176, -2, 22],
            [288, 196, 8, 20],
            [312, 204, 4, 22],
            [334, 202, -2, 20],
          ],
          5,
          "#fbe8a8",
        ) +
        stroke("M206 226Q240 246 276 246M210 240Q240 260 268 262", 5, "#3aa09a"),
    )
  );
};

const nursingSow = () => {
  const piglets = [
    [150, "#f8dcc0"],
    [212, "#c2703c"],
    [274, "#f8dcc0"],
    [336, "#2a1812"],
    [398, "#f8dcc0"],
    [460, "#c2703c"],
  ];
  const body = [
    [
      [150, 176, 130],
      [280, 160, 196],
      [430, 172, 176],
      [500, 190, 120],
    ],
    [
      [150, 186, 116],
      [98, 206, 86],
      [62, 216, 54],
    ],
  ];
  return (
    spray(300, 200, 330, 200, "#c2562f", 0.6) +
    pigment(
      fill("M-10 270C120 246 200 290 320 268S520 262 612 280V420H-10Z", "#2a120c") +
        rimmed(
          [
            [540, 160, 12],
            [566, 146, 11],
            [560, 122, 10],
            [578, 112, 7],
          ],
          "#e8a080",
          COAL,
          7,
        ) +
        rimmedLimbs(
          [
            [
              [186, 240, 44],
              [150, 268, 26],
              [112, 280, 18],
            ],
            [
              [500, 236, 50],
              [534, 268, 28],
              [566, 280, 18],
            ],
          ],
          "#d88c70",
          COAL,
          9,
        ) +
        shaded(
          rimmedLimbs(body, "#f0b090", COAL, 11),
          spray(280, 90, 220, 70, "#fbe4cc", 0.9) + spray(300, 260, 230, 50, "#a4482c", 0.7),
        ) +
        within(
          limbs(body, COAL),
          oval(400, 96, 60, 44, "#2a1812") + oval(236, 110, 34, 26, "#2a1812"),
        ) +
        inked("M142 116C110 100 84 116 78 146 96 168 120 166 146 150Z", "#c87058", "", 9) +
        oval(54, 218, 21, 28, COAL) +
        oval(53, 218, 15, 22, "#e89078") +
        piglets
          .map(([x, colour]) =>
            rimmedLimbs(
              [
                [
                  [x, 262, 36],
                  [x, 292, 46],
                  [x, 330, 46],
                ],
                [
                  [x - 16, 262, 12],
                  [x - 24, 250, 8],
                ],
                [
                  [x + 16, 262, 12],
                  [x + 24, 250, 8],
                ],
                [
                  [x - 15, 336, 14],
                  [x - 19, 362, 11],
                ],
                [
                  [x + 15, 336, 14],
                  [x + 19, 362, 11],
                ],
              ],
              colour,
              COAL,
              8,
            ),
          )
          .join(""),
    ) +
    fineLines(
      stroke("M108 190Q120 200 132 190", 6, COAL) +
        oval(48, 210, 4, 6, COAL) +
        oval(48, 228, 4, 6, COAL) +
        stroke("M66 240Q84 250 100 240", 5, COAL) +
        piglets
          .map(([x, colour]) =>
            stroke(`M${x} 340a7 7 0 1 1 9 8`, 5, colour === "#2a1812" ? "#e8a080" : "#7a3020"),
          )
          .join("") +
        stroke("M30 384Q90 370 150 386M330 390Q400 376 470 390", 6, "#7a4030") +
        strokes(tufts(6, 18, 200, 72, 240, 12, 12, -4), 3.4, "#fbeedc"),
    )
  );
};

const wildAndTame = () => {
  const wild = ox(138, 214, 0.8, 1, {
    coat: "#2a1510",
    light: "#7a4028",
    shade: "#17100c",
    reach: 1.5,
  });
  const tame = ox(454, 204, 0.88, -1, {
    coat: "#f4ead0",
    light: "#fffaf0",
    shade: "#c8a070",
    reach: 0.55,
    patches: oval(-50, -40, 44, 34, "#b0401c") + oval(56, -14, 30, 40, "#b0401c"),
  });
  const calf = ox(296, 346, 0.44, 1, {
    coat: "#a4401c",
    light: "#e08850",
    shade: "#5a2010",
    reach: 0.3,
    patches: oval(20, -20, 30, 40, "#f4ead0"),
  });
  return (
    spray(300, 230, 330, 200, "#8c4a1c", 0.6) +
    pigment(
      fill("M-10 310C140 292 420 314 612 298V420H-10Z", "#6a7a30") +
        wild.paint +
        tame.paint +
        calf.paint +
        rimmed(
          [
            [404, 124, 11],
            [388, 168, 11],
            [392, 222, 11],
            [452, 258, 9],
            [520, 256, 9],
            [604, 216, 9],
          ],
          "#c8281a",
          COAL,
          5,
        ),
    ) +
    fineLines(
      wild.lines +
        tame.lines +
        calf.lines +
        strokes(tufts(9, 26, 10, 316, 570, 76, 2, -16), 4, "#b8c060") +
        strokes(tufts(3, 16, 110, 142, 80, 18, -8, 14), 4, "#8c5030"),
    )
  );
};

export const TECHS = {
  Poultry: { seed: 274, draw: proudRooster },
  Pig: { seed: 275, draw: nursingSow },
  "Animal Breeding": { seed: 276, draw: wildAndTame },
};
