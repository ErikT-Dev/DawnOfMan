import { ground } from "../background.mjs";
import { lined, painted } from "../figures.mjs";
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
  BONE,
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
import { bulk, farHerd, fist, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { jar } from "../trade_parts.mjs";

const blownPowder = () => {
  const man = inPose("standing", {
    at: [108, 262],
    size: 1.02,
    skin: COAL,
    light: HIDE,
    pelt: RED_OCHRE,
    hair: "short",
    arms: [
      [
        [52, -92],
        [92, -130],
      ],
      [
        [48, -66],
        [100, -112],
      ],
    ],
  });
  const cloud = [
    [262, 118, 38, 30],
    [318, 92, 54, 44],
    [330, 150, 54, 42],
    [390, 84, 56, 46],
    [404, 152, 62, 48],
    [464, 118, 58, 52],
    [450, 186, 46, 34],
  ];
  const leaf = (x, y, size, turn, colour) =>
    placed(
      x,
      y,
      size,
      turn,
      patch(
        "M0 32C-20 24-40 26-42 4-46-10-26-20-20-16-18-32-6-38 0-44 6-38 18-32 20-16 26-20 46-10 42 4 40 26 20 24 0 32Z",
        colour,
        spray(-10, -14, 26, 24, CLAY, 0.7),
      ) + stroke("M0 30V-26M0 10-24-2M0 10 24-2", 4, STRAW),
    );
  const beetle = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      stroke("M-14-8-24-16M-16 0H-28M-14 8-24 16M14-8 24-16M16 0H28M14 8 24 16", 4, COAL) +
        oval(0, 2, 15, 18, RED_OCHRE) +
        oval(0, -16, 9, 7, COAL) +
        stroke("M0-8V18", 3, COAL),
    );
  return (
    spray(260, 180, 320, 200, "#f8e4a8", 0.5) +
    farHerd([["stag", 220, 40, 0.2]]) +
    hand(44, 50, 0.48, -10, BLOOD) +
    pigment(
      limbs(
        [
          [
            [470, 420, 22],
            [456, 320, 18],
            [492, 230, 17],
            [470, 130, 14],
            [500, 40, 12],
            [490, -10, 9],
          ],
          [
            [560, 420, 20],
            [548, 300, 17],
            [572, 200, 14],
            [556, 90, 11],
            [574, -10, 9],
          ],
          [
            [470, 320, 11],
            [420, 290, 9],
            [400, 250, 6],
          ],
        ],
        HIDE,
      ) +
        [
          [540, 36, 1, 20],
          [574, 128, 1, -10],
          [542, 232, 1.05, 14],
          [426, 262, 0.95, -30],
          [416, 344, 1, -14],
          [520, 332, 1.05, 10],
          [578, 356, 0.9, -20],
        ]
          .map(([x, y, size, turn], k) => leaf(x, y, size, turn, k % 2 ? COAL : SOOT))
          .join("") +
        cloud.map(([x, y, rx, ry]) => oval(x, y, rx, ry, CREAM)).join("") +
        within(
          cloud.map(([x, y, rx, ry]) => oval(x, y, rx, ry, COAL)).join(""),
          spray(360, 80, 150, 50, CHALK, 1) +
            spray(410, 210, 150, 50, CLAY, 0.9) +
            spray(270, 150, 40, 30, CLAY, 0.7),
        ) +
        man.paint +
        limb(
          [
            [150, 116, 14],
            [196, 118, 18],
            [244, 116, 26],
          ],
          OCHRE,
        ) +
        patch(
          "M100 84C112 76 140 80 152 96L158 128C146 142 118 144 104 132Z",
          CREAM,
          spray(140, 134, 30, 16, CLAY, 0.7),
        ) +
        beetle(300, 300, 160) +
        beetle(352, 354, 30) +
        beetle(268, 372, -70) +
        patch("M184 374H250L242 398H192Z", COAL, "") +
        ground(404, EARTH),
    ) +
    fineLines(
      man.lines +
        oval(136, 102, 8, 6, COAL) +
        stroke("M96 104 72 100M98 124 74 128", 6, CREAM) +
        dots(
          [
            [296, 84],
            [340, 66],
            [352, 116],
            [300, 140],
            [398, 62],
            [420, 110],
            [380, 160],
            [446, 90],
            [468, 148],
            [430, 178],
            [492, 106],
          ],
          6,
          OCHRE,
        ) +
        dots(
          [
            [290, 190],
            [324, 210],
            [360, 214],
            [404, 222],
            [308, 240],
            [350, 256],
          ],
          5,
          CREAM,
        ) +
        stroke("M200 362C190 348 206 338 198 322M226 362C216 348 232 338 224 322", 6, BLOOD),
    )
  );
};

const archedCat = () => {
  const coat = { light: STRAW, shade: HIDE };
  const back = [
    [
      [236, 160, 62],
      [268, 108, 72],
      [330, 78, 76],
      [392, 104, 76],
      [420, 160, 70],
    ],
  ];
  const legs = [
    [
      [238, 160, 52],
      [232, 216, 28],
      [226, 264, 25],
    ],
    [
      [426, 160, 60],
      [446, 212, 30],
      [430, 264, 26],
    ],
  ];
  const far = [
    [
      [268, 150, 44],
      [276, 214, 25],
      [280, 262, 22],
    ],
    [
      [396, 150, 50],
      [392, 214, 25],
      [382, 262, 22],
    ],
  ];
  const tail = [
    [
      [424, 124, 28],
      [474, 116, 26],
      [498, 70, 26],
      [488, 18, 22],
    ],
  ];
  const head = [
    [
      [186, 134, 78],
      [208, 134, 80],
    ],
    [
      [160, 108, 28],
      [150, 70, 7],
    ],
    [
      [222, 106, 28],
      [234, 68, 7],
    ],
  ];
  const jar = "M170 264H484C534 300 540 370 500 420H152C112 370 118 300 170 264Z";
  const mouse = [
    [
      [74, 372, 38],
      [104, 376, 30],
      [126, 382, 12],
    ],
    [
      [58, 384, 9],
      [30, 392, 7],
      [10, 372, 5],
    ],
  ];
  return (
    spray(330, 190, 280, 200, "#a86a3e", 0.85) +
    hand(48, 56, 0.56, -10, OCHRE) +
    farHerd(
      [
        ["stag", 70, 200, 0.26],
        ["bison", 556, 170, 0.36, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      patch(jar, BLOOD, spray(230, 320, 100, 50, RUST, 0.95) + spray(480, 380, 90, 80, SOOT, 0.9)) +
        shaded(oval(327, 266, 160, 24, SOOT), "") +
        shaded(oval(327, 266, 142, 17, STRAW), spray(360, 276, 120, 12, HIDE, 0.8)) +
        limbs(far, CLAY) +
        bulk(tail, OCHRE, coat) +
        bulk([...back, ...legs], OCHRE, coat) +
        bulk(head, OCHRE, coat) +
        bulk(mouse, BONE, { light: CHALK, shade: CLAY }) +
        oval(100, 358, 9, 9, CLAY) +
        ground(406, SOOT),
    ) +
    fineLines(
      within(
        limbs([...back, ...tail], COAL),
        stroke(
          "M268 60 280 112M306 30 310 88M346 26 344 84M388 44 372 100M430 80 400 130M448 96 462 142M476 84 520 98M470 50 520 56M470 26 510 22",
          12,
          SOOT,
        ),
      ) +
        strokes(
          [
            [256, 66, -8, -20],
            [288, 40, -6, -24],
            [326, 30, 0, -26],
            [364, 34, 8, -24],
            [402, 54, 12, -20],
          ],
          7,
          OCHRE,
        ) +
        [
          [178, 128],
          [216, 128],
        ]
          .map(([x, y]) => oval(x, y, 13, 11, CHALK) + oval(x, y, 4, 10, COAL))
          .join("") +
        fill("M190 146H206L198 156Z", COAL) +
        stroke("M184 166Q198 156 212 166", 5, COAL) +
        fill("M188 164 192 176 196 162ZM202 162 206 176 210 164Z", CHALK) +
        stroke("M166 146 124 138M166 154 126 160M228 146 268 140M228 154 264 162", 4, CREAM) +
        stroke(
          "M136 344 166 322 196 344 226 322 256 344 286 322 316 344 346 322 376 344 406 322 436 344 466 322 496 344 518 326",
          8,
          CREAM,
        ) +
        dots(
          [
            [166, 356],
            [226, 356],
            [286, 356],
            [346, 356],
            [406, 356],
            [466, 356],
          ],
          6,
          OCHRE,
        ) +
        dots([[116, 374]], 4, COAL) +
        dots(
          [
            [150, 396],
            [130, 400],
            [540, 396],
          ],
          5,
          STRAW,
        ),
    )
  );
};

const sweptLocusts = () => {
  const sweeper = fist({
    at: [506, 66],
    size: 0.84,
    turn: 150,
    skin: RED_OCHRE,
    light: RUST,
    elbow: [-220, 20],
  });
  const twigs = Array.from({ length: 15 }, (unused, k) => {
    const angle = 1.72 + k * 0.082;
    const long = 176 + ((k * 5) % 4) * 10;
    return [
      [404 + (k - 7) * -1.4, 158, 11],
      [404 + Math.cos(angle) * long * 0.55, 158 + Math.sin(angle) * long * 0.55, 13],
      [404 + Math.cos(angle) * long, 158 + Math.sin(angle) * long, 6],
    ];
  });
  const locust = (x, y, size, turn, colour) => ({
    paint: placed(
      x,
      y,
      size,
      turn,
      limbs(
        [
          [
            [4, 0, 8],
            [24, -34, 8],
            [44, 14, 6],
          ],
          [
            [-14, 4, 7],
            [-22, 24, 5],
          ],
          [
            [-28, 4, 7],
            [-38, 22, 5],
          ],
        ],
        colour,
      ) +
        bulk(
          [
            [
              [50, 6, 9],
              [0, 0, 24],
              [-34, -2, 26],
            ],
          ],
          colour,
          { light: CLAY, shade: COAL },
        ) +
        patch("M-22-8C10-26 50-18 70 4 40 10 0 6-22-8Z", OCHRE, spray(40, 0, 40, 10, HIDE, 0.6)) +
        limbs(
          [
            [
              [-42, -10, 4],
              [-62, -32, 3],
            ],
            [
              [-44, -6, 4],
              [-70, -18, 3],
            ],
          ],
          colour,
        ),
    ),
    lines: placed(x, y, size, turn, dots([[-38, -6]], 4.4, CREAM)),
  });
  const swarm = [
    locust(92, 66, 1.05, 14, SOOT),
    locust(222, 52, 0.95, -26, HIDE),
    locust(74, 184, 1.05, -8, HIDE),
    locust(204, 160, 1.12, 22, COAL),
    locust(98, 300, 1.05, 30, SOOT),
    locust(212, 280, 0.95, -20, HIDE),
  ];
  return (
    spray(260, 200, 310, 200, "#d8b088", 0.6) +
    hand(556, 236, 0.5, 10, BLOOD) +
    farHerd([["stag", 340, 50, 0.22]]) +
    pigment(
      patch(
        "M-10 372C140 362 400 380 610 366V420H-10Z",
        SOOT,
        spray(300, 372, 300, 12, HIDE, 0.8),
      ) +
        painted(swarm) +
        limbs(
          [
            [
              [470, 372, 8],
              [474, 318, 6],
            ],
            [
              [510, 370, 8],
              [506, 296, 6],
            ],
            [
              [550, 370, 8],
              [556, 310, 6],
            ],
            [
              [508, 330, 6],
              [526, 312, 4],
            ],
            [
              [472, 344, 6],
              [456, 326, 4],
            ],
            [
              [553, 342, 6],
              [572, 326, 4],
            ],
          ],
          HIDE,
        ) +
        limb(
          [
            [398, 164, 30],
            [450, 114, 24],
            [560, 6, 24],
          ],
          HIDE,
        ) +
        limbs(
          twigs.filter((unused, k) => k % 2 === 0),
          HIDE,
        ) +
        limbs(
          twigs.filter((unused, k) => k % 2 === 1),
          OCHRE,
        ) +
        limb(
          [
            [372, 150, 24],
            [398, 172, 30],
            [424, 186, 24],
          ],
          BLOOD,
        ) +
        sweeper.paint,
    ) +
    fineLines(
      sweeper.lines +
        lined(swarm) +
        stroke("M366 162 416 198M380 146 428 182", 5, CREAM) +
        stroke("M286 338C320 356 360 358 396 346M300 362C330 374 362 376 390 368", 7, BLOOD) +
        stroke("M282 90C262 104 250 112 246 124M306 118C286 130 276 140 272 152", 7, BLOOD) +
        strokes(
          [
            [20, 390, 60, 2],
            [120, 386, 70, 2],
            [240, 392, 80, 0],
            [420, 390, 70, -2],
            [530, 388, 50, 0],
          ],
          5,
          CLAY,
        ),
    )
  );
};

export const TECHS = {
  "Sulfur Pesticide": { seed: 262, draw: blownPowder },
  Cat: { seed: 263, draw: archedCat },
  "Pest Control": { seed: 264, draw: sweptLocusts },
};
