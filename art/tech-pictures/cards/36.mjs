import { pointsAlong } from "../crafts.mjs";
import { person } from "../figures.mjs";
import { flame } from "../fire_and_stones.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
import {
  BLOOD,
  BONE,
  BRIGHT,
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
import { around, limb, limbs, placed } from "../shapes.mjs";

const ant = (x, y, size, turn, colour = COAL) =>
  placed(
    x,
    y,
    size,
    turn,
    oval(-22, 0, 17, 12, colour) +
      oval(0, 0, 9, 7, colour) +
      oval(17, 0, 11, 10, colour) +
      stroke(
        "M-4-4-14-24M0-4 2-26M4-4 18-22M-4 4-14 24M0 4 2 26M4 4 18 22M24-5 38-14M24 5 38 14",
        4,
        colour,
      ),
  );

const hangingComb = () => {
  const cells = Array.from({ length: 9 }, (unused, row) =>
    Array.from({ length: 13 }, (unusedToo, k) => [180 + k * 27 + (row % 2) * 13.5, 78 + row * 24]),
  )
    .flat()
    .filter(([x, y]) => ((x - 345) / 152) ** 2 + ((y - 62) / 206) ** 2 < 0.94);
  const bee = (x, y, look) =>
    placed(
      x,
      y,
      1.1,
      0,
      oval(0, 0, 11, 7.5, OCHRE) +
        stroke("M-3-7V7M4-7V7", 3.4, COAL) +
        oval(11, 0, 5, 5, COAL) +
        oval(-3, -10, 5, 8, CREAM) +
        oval(5, -10, 5, 8, CREAM),
      look,
    );
  const hunter = person({
    size: 0.84,
    skin: "#5a1f10",
    light: "#c2562f",
    pelt: "#d8963a",
    hair: "short",
    look: 1,
    hip: [86, 250],
    chest: [96, 172],
    head: [112, 124],
    arms: [
      [
        [78, 134],
        [70, 88],
      ],
      [
        [140, 190],
        [184, 170],
      ],
    ],
    legs: [
      [
        [130, 274],
        [98, 320],
        [120, 332],
      ],
      [
        [122, 292],
        [74, 332],
        [92, 350],
      ],
    ],
  });
  return (
    spray(340, 190, 260, 200, "#f0c060", 0.7) +
    hand(546, 330, 0.58, 10, "#8c2a17") +
    hand(480, 356, 0.5, -8, "#8c2a17") +
    pigment(
      fill("M0 0H600V34C540 66 500 48 440 62 360 76 280 56 200 62 130 70 60 40 0 54Z", "#4a3a30") +
        limb(
          [
            [70, 40, 12],
            [64, 200, 11],
            [84, 330, 11],
            [70, 420, 10],
          ],
          SOOT,
        ) +
        hunter.paint +
        shaded(
          fill("M190 60C184 150 220 270 345 270S506 150 500 60C420 74 280 74 190 60Z", BRIGHT),
          spray(300, 130, 120, 100, "#e8c27a", 0.75) + spray(440, 210, 90, 90, "#8c4210", 0.85),
        ) +
        limbs(
          [
            [
              [290, 256, 16],
              [290, 300, 9],
              [290, 326, 14],
            ],
            [
              [346, 262, 18],
              [346, 330, 9],
              [346, 366, 17],
            ],
            [
              [400, 250, 14],
              [401, 286, 8],
              [400, 304, 12],
            ],
          ],
          OCHRE,
        ) +
        fill("M184 160 222 142 232 160 194 184Z", "#6a4a1c") +
        flame(236, 156, 0.3, "#8c2a17", RUST, "#f4dc90"),
    ) +
    fineLines(
      hunter.lines +
        cells.map(([x, y]) => oval(x, y, 8.4, 8, EARTH)).join("") +
        [
          [540, 120, 1],
          [556, 190, -1],
          [510, 250, 1],
          [460, 300, -1],
          [224, 306, 1],
          [180, 90, -1],
          [566, 260, 1],
          [236, 236, 1],
          [420, 346, 1],
          [544, 74, -1],
        ]
          .map((one) => bee(...one))
          .join("") +
        `<g opacity=".7">${stroke("M240 128C226 110 254 98 240 78M252 132C246 114 268 106 258 86", 6, "#8a7a6c")}</g>`,
    )
  );
};

const antStitches = () => {
  const arm = [
    [
      [-30, 246, 200],
      [160, 222, 178],
      [320, 206, 128],
      [420, 200, 104],
    ],
    [
      [420, 196, 100],
      [456, 196, 96],
    ],
    [
      [446, 164, 34],
      [510, 138, 29],
      [562, 124, 20],
    ],
    [
      [462, 188, 34],
      [534, 178, 29],
      [592, 172, 20],
    ],
    [
      [462, 214, 34],
      [530, 220, 29],
      [584, 226, 20],
    ],
    [
      [444, 236, 32],
      [500, 256, 26],
      [540, 272, 18],
    ],
    [
      [406, 170, 44],
      [430, 112, 32],
      [470, 76, 21],
    ],
  ];
  return (
    spray(300, 330, 320, 110, "#8a4a26", 0.6) +
    farHerd([
      ["stag", 212, 44, 0.22],
      ["stag", 268, 50, 0.17],
      ["bison", 556, 44, 0.5, -1],
    ]) +
    hand(48, 58, 0.56, -10, BLOOD) +
    hand(124, 46, 0.48, 6, BLOOD) +
    pigment(
      bulk(arm, STRAW, { light: CREAM, shade: HIDE }) +
        patch(
          "M74 226C160 176 290 196 396 194 300 254 180 266 74 226Z",
          RUST,
          spray(230, 220, 170, 26, BLOOD, 0.9),
        ) +
        fill("M92 222C176 194 280 210 374 198 284 232 180 240 92 222Z", "#5a140c") +
        [
          [124, 220, 88],
          [180, 217, 94],
          [236, 216, 86],
          [292, 212, 93],
          [346, 206, 86],
        ]
          .map(([x, y, turn]) => ant(x, y - 6, 1.42, turn))
          .join("") +
        patch(
          "M440 344H572C568 382 542 400 506 400S444 382 440 344Z",
          COAL,
          spray(480, 366, 40, 26, EARTH, 0.9),
        ) +
        oval(506, 344, 66, 13, OCHRE) +
        limbs(
          [
            [
              [30, 388, 6],
              [120, 366, 12],
              [220, 352, 15],
            ],
            [
              [100, 370, 11],
              [90, 340, 4],
            ],
            [
              [150, 362, 11],
              [140, 330, 4],
            ],
            [
              [196, 356, 11],
              [188, 322, 4],
            ],
          ],
          SOOT,
        ),
    ) +
    fineLines(
      ant(330, 366, 0.86, -10) +
        ant(392, 384, 0.76, 14) +
        ant(276, 390, 0.64, 0) +
        stroke(
          "M22 156C28 200 28 290 18 338M46 156C52 200 52 290 42 334M70 158C74 170 76 180 76 190",
          7,
          BLOOD,
        ) +
        stroke("M448 362Q506 384 564 362", 4, CREAM) +
        stroke("M474 326C462 312 482 300 470 286M508 326C496 312 516 300 504 286", 5, CREAM) +
        dots(
          [
            [236, 268],
            [242, 284],
            [238, 302],
          ],
          6,
          BLOOD,
        ) +
        dots(around(7, 416, 200, 24, 30, -1.2, 1.4), 4.4, BLOOD) +
        grass(7, 404, SOOT),
    )
  );
};

const grubOnStick = () => {
  const spine = pointsAlong([
    [168, 250],
    [176, 158],
    [256, 106],
    [346, 116],
    [400, 186],
    [382, 262],
  ]);
  const rings = spine.filter((unused, k) => k % 4 === 0);
  return (
    spray(300, 190, 300, 200, "#c98a4e", 0.75) +
    hand(46, 60, 0.56, -10, "#c2562f") +
    hand(552, 334, 0.5, 10, "#c2562f") +
    pigment(
      `<g opacity=".8">${fill("M452 372C462 300 474 250 484 196 490 160 504 156 512 190 520 160 536 164 540 204 550 270 570 330 590 372Z", "#8a4a28")}</g>` +
        limb(
          [
            [60, 402, 20],
            [240, 250, 17],
            [480, 44, 11],
          ],
          OCHRE,
        ) +
        rings
          .map(([x, y], k) => {
            const size = 36 + Math.sin((k / 10) * Math.PI) * 17;
            return shaded(
              oval(x, y, size, size, k % 2 === 0 ? CREAM : BONE),
              spray(x - 12, y - 18, size, size * 0.8, "#fffaf0", 0.9) +
                spray(x + 20, y + 26, size * 0.8, size * 0.7, "#a8783c", 0.8),
            );
          })
          .join("") +
        limbs(
          [
            [
              [208, 190, 12],
              [236, 206, 9],
              [232, 228, 5],
            ],
            [
              [222, 172, 12],
              [256, 188, 9],
              [258, 212, 5],
            ],
            [
              [250, 160, 12],
              [282, 176, 9],
              [286, 198, 5],
            ],
          ],
          RED_OCHRE,
        ) +
        shaded(oval(166, 264, 43, 40, RED_OCHRE), spray(150, 246, 30, 26, "#c2562f", 0.8)) +
        stroke("M140 292C140 312 156 316 162 306M188 296C194 314 178 320 172 308", 8, "#3a1a10") +
        limb(
          [
            [60, 402, 20],
            [118, 352, 19],
            [150, 326, 18],
          ],
          OCHRE,
        ) +
        limb(
          [
            [392, 122, 13],
            [430, 88, 12],
            [480, 44, 9],
          ],
          OCHRE,
        ),
    ) +
    fineLines(
      dots(
        [
          [150, 262],
          [178, 268],
        ],
        6,
        COAL,
      ) +
        dots(
          [
            [198, 146],
            [236, 104],
            [282, 86],
            [330, 88],
            [374, 112],
            [404, 152],
            [414, 200],
            [398, 246],
          ],
          5,
          "#8c3a1a",
        ) +
        [
          [330, 330, -10],
          [390, 356, 8],
          [270, 366, 4],
          [450, 340, -30],
          [500, 262, -80],
          [526, 306, -100],
        ]
          .map(([x, y, turn]) => ant(x, y, 0.78, turn, CREAM))
          .join("") +
        stroke("M496 214V240M524 220V250M480 280V300M548 270V296M510 320V340", 5, "#3a1a10"),
    )
  );
};

export const TECHS = {
  Honey: { seed: 103, draw: hangingComb },
  "Wound Closure": { seed: 104, draw: antStitches },
  "Insect Eating": { seed: 105, draw: grubOnStick },
};
