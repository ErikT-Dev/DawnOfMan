import {
  H,
  dots,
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
import { farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const stonesDownTheStreet = () => {
  const [far, near] = [118, 412];
  const rows = [0, 0.1, 0.21, 0.34, 0.5, 0.71, 1];
  const xAt = (across, depth) => 296 + across * (60 + depth * 330);
  const yAt = (depth) => far + (near - far) * depth;
  const tones = [
    [CREAM, CHALK],
    [CLAY, OCHRE],
    [OCHRE, STRAW],
    ["#8d8073", BONE],
    [BONE, CHALK],
    [HIDE, CLAY],
  ];
  const stones = rows.slice(1).flatMap((to, row) => {
    const from = rows[row];
    const gap = 0.012;
    const joints = row % 2 === 0 ? [0.14, 0.4, 0.72, 1.06] : [0.14, 0.56, 0.84, 1.06];
    return [-1, 1].flatMap((side) =>
      joints.slice(1).map((outer, k) => {
        const inner = joints[k] + 0.025;
        const [top, bottom] = [from + gap, to - gap];
        const [colour, light] = tones[(row * 5 + k * 2 + (side > 0 ? 3 : 0)) % 6];
        const corners = [
          [side * inner, top],
          [side * (outer - 0.02), top + gap],
          [side * outer, bottom],
          [side * inner, bottom - gap],
        ].map(([across, depth]) => `${xAt(across, depth)} ${yAt(depth)}`);
        return patch(
          `M${corners.join("L")}Z`,
          colour,
          spray(xAt((side * (inner + outer)) / 2, from), yAt(from), 90, 40, light, 0.9),
        );
      }),
    );
  });
  const paver = inPose("kneeling", {
    at: [474, 236],
    size: 1.06,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "short",
    arms: [
      [
        [44, -40],
        [88, -8],
      ],
      [
        [36, -30],
        [84, 12],
      ],
    ],
  });
  const wave =
    "M294 126Q302 146 294 166T292 214T290 276T282 344T280 408M304 220Q312 250 306 290T314 400";
  return (
    spray(296, 60, 260, 100, "#d8b088", 0.6) +
    farHerd([["stag", 290, 54, 0.28]]) +
    pigment(
      patch(
        "M-10-10H150L226 116 -10 330Z",
        RED_OCHRE,
        spray(170, 60, 90, 120, RUST, 1) + spray(0, 260, 170, 130, SOOT, 0.7),
      ) +
        patch(
          "M610-10H440L366 116 610 330Z",
          RED_OCHRE,
          spray(420, 60, 90, 120, RUST, 1) + spray(610, 260, 170, 130, SOOT, 0.7),
        ) +
        patch("M40 80 104 66 108 214 44 270Z", COAL) +
        patch("M152 78 186 82 188 142 156 170Z", COAL) +
        patch("M560 80 500 66 494 214 556 270Z", COAL) +
        patch(
          `M${xAt(-1.08, 0)} ${far}H${xAt(1.08, 0)}L${xAt(1.08, 1)} ${near}H${xAt(-1.08, 1)}Z`,
          SOOT,
        ) +
        stones.join("") +
        patch(
          `M${xAt(-0.1, 0)} ${far}H${xAt(0.1, 0)}L${xAt(0.1, 1)} ${near}H${xAt(-0.1, 1)}Z`,
          BLOOD,
        ) +
        paver.paint +
        patch("M352 246 404 238 420 262 362 272Z", RUST, spray(376, 240, 30, 16, STRAW, 1)),
    ) +
    fineLines(
      paver.lines +
        stroke(wave, 6, CREAM) +
        strokes(
          [
            [20, 60, 100, -30],
            [12, 30, 90, -28],
            [480, 34, 100, 28],
            [570, 100, 30, 14],
          ],
          5,
          OCHRE,
        ) +
        strokes(
          [
            [352, 226, -14, -14],
            [374, 220, -4, -18],
            [336, 244, -18, -4],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [70, 240],
            [96, 200],
            [544, 240],
            [512, 200],
          ],
          5,
          OCHRE,
        ) +
        hand(208, 40, 0.42, -10, BLOOD),
    )
  );
};

const shovelAndTiredDigger = () => {
  const worker = inPose("standing", {
    at: [474, 256],
    size: 1,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    chest: [22, -72],
    head: [50, -124],
    arms: [
      [
        [46, -30],
        [58, -72],
      ],
      [
        [52, -26],
        [62, -60],
      ],
    ],
  });
  return (
    spray(220, 170, 280, 200, "#c2662f", 0.7) +
    hand(44, 48, 0.54, -10, OCHRE) +
    farHerd(
      [
        ["stag", 536, 60, 0.26, -1],
        ["stag", 486, 70, 0.2, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        "M-10 372C120 364 260 366 340 372 352 392 380 404 420 400L430 372C500 368 560 370 610 374V420H-10Z",
        SOOT,
      ) +
        limb(
          [
            [194, -20, 29],
            [196, 130, 30],
            [198, 226, 30],
          ],
          OCHRE,
        ) +
        limb(
          [
            [187, -20, 9],
            [189, 210, 9],
          ],
          STRAW,
        ) +
        limbs(
          [
            [
              [180, 40, 11],
              [214, 44, 11],
            ],
            [
              [180, 58, 11],
              [214, 62, 11],
            ],
          ],
          CREAM,
        ) +
        patch(
          "M112 180C160 170 236 170 284 180 290 250 270 320 198 352 126 320 106 250 112 180Z",
          CREAM,
          spray(160, 210, 70, 80, CHALK, 1) + spray(230, 330, 110, 60, CLAY, 0.9),
        ) +
        limb(
          [
            [197, 160, 34],
            [198, 236, 26],
            [198, 256, 14],
          ],
          OCHRE,
        ) +
        patch(
          "M20 384C70 330 130 300 196 304 270 300 330 330 372 384 280 400 120 400 20 384Z",
          HIDE,
          spray(180, 306, 150, 34, CLAY, 1) + spray(200, 400, 200, 40, SOOT, 0.9),
        ) +
        limb(
          [
            [408, 384, 12],
            [410, 260, 12],
            [412, 176, 12],
          ],
          CLAY,
        ) +
        worker.paint +
        [
          [60, 356, 15, 10],
          [330, 350, 16, 11],
          [350, 372, 12, 8],
          [40, 376, 12, 8],
        ]
          .map(([x, y, rx, ry]) =>
            shaded(oval(x, y, rx, ry, CLAY), spray(x - 4, y - 6, rx, ry, STRAW, 0.8)),
          )
          .join(""),
    ) +
    fineLines(
      worker.lines +
        strokes(
          [
            [176, 210, 42, 4],
            [176, 228, 42, 4],
            [178, 192, 40, 4],
          ],
          7,
          BLOOD,
        ) +
        dots(
          [
            [110, 344],
            [150, 326],
            [200, 330],
            [250, 336],
            [290, 354],
            [180, 360],
            [230, 366],
            [130, 372],
          ],
          5,
          OCHRE,
        ) +
        strokes(
          [
            [394, 92, -14, -14],
            [420, 78, -4, -20],
            [450, 82, 8, -18],
          ],
          6,
          CREAM,
        ) +
        dots(
          [
            [350, 120],
            [338, 140],
            [360, 146],
          ],
          5,
          CREAM,
        ) +
        stroke("M364 344Q380 330 376 312", 4, HIDE),
    )
  );
};

const roadOverHills = () => {
  const cart = (x, y, size) =>
    placed(
      x,
      y,
      size,
      -14,
      patch("M-44-30H44L36 8H-36Z", BLOOD, spray(-10, -30, 40, 20, RUST, 1)) +
        limbs(
          [
            [
              [-30, -36, 26],
              [-4, -44, 28],
              [28, -36, 26],
            ],
          ],
          OCHRE,
        ) +
        oval(-22, 14, 14, 14, COAL) +
        oval(24, 14, 14, 14, COAL) +
        dots(
          [
            [-22, 14],
            [24, 14],
          ],
          4,
          CREAM,
        ),
    );
  const tree = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [0, 30, 9],
          [0, -10, 8],
        ],
        COAL,
      ) +
        patch(
          "M0-78 16-44 9-46 24-14 13-16 30 14H-30L-13-16-24-14-9-46-16-44Z",
          COAL,
          spray(-8, -30, 18, 40, HIDE, 0.9),
        ),
    );
  const mark = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-20 30C-24-20-14-44 0-46 14-44 24-20 20 30Z",
        "#8d8073",
        spray(-6, -26, 18, 28, CHALK, 1),
      ),
    );
  return (
    spray(470, 80, 260, 130, "#c2662f", 0.85) +
    hand(48, 48, 0.54, -10, OCHRE) +
    farHerd(
      [
        ["stag", 190, 70, 0.28],
        ["stag", 246, 82, 0.2],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        "M-10 190C100 130 220 130 330 170 440 120 540 110 610 130V420H-10Z",
        HIDE,
        spray(120, 146, 170, 30, CLAY, 0.9) + spray(520, 124, 140, 26, CLAY, 0.9),
      ) +
        patch(
          "M-10 280C120 220 270 220 400 262 480 236 560 230 610 236V420H-10Z",
          BLOOD,
          spray(230, 226, 190, 30, RUST, 0.9) + spray(300, 420, 330, 90, SOOT, 0.7),
        ) +
        patch("M-10 420V360C160 320 340 330 610 330V420Z", SOOT) +
        patch(
          "M420 134V34H444V54H464V34H488V54H528V34H552V54H572V34H596V134Z",
          BONE,
          spray(480, 40, 100, 50, CHALK, 1) + spray(510, 138, 110, 26, CLAY, 0.8),
        ) +
        patch("M478 136C478 92 490 76 508 76S538 92 538 136Z", COAL) +
        patch(
          "M484 134H532C520 170 470 200 420 232 330 290 250 350 214 412H22C100 340 230 270 340 216 420 178 472 160 484 134Z",
          CREAM,
          spray(400, 220, 130, 70, CHALK, 1) + spray(110, 410, 180, 60, OCHRE, 0.9),
        ) +
        tree(70, 240, 0.9) +
        tree(130, 214, 0.7) +
        tree(238, 190, 0.56) +
        tree(500, 300, 1.1) +
        tree(560, 330, 1.25) +
        tree(566, 196, 0.6) +
        mark(342, 334, 0.95) +
        mark(448, 252, 0.6) +
        mark(98, 306, 0.6) +
        cart(180, 338, 1.05) +
        cart(362, 226, 0.6),
    ) +
    fineLines(
      stroke("M96 404C160 340 270 280 372 224M150 406C200 352 280 300 390 236", 4, CLAY) +
        strokes(
          [
            [438, 72, 14, 0],
            [452, 96, 14, 0],
            [560, 72, 14, 0],
            [550, 98, 14, 0],
          ],
          4,
          CLAY,
        ),
    )
  );
};

export const TECHS = {
  "Street Paving": { seed: 313, draw: stonesDownTheStreet },
  Shovel: { seed: 314, draw: shovelAndTiredDigger },
  Roads: { seed: 315, draw: roadOverHills },
};
