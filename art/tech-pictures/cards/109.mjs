import { lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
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
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, line, placed } from "../shapes.mjs";

const stoneHeads = () => {
  const colossus = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-70-170C-56-196 30-200 52-180 62-160 60-136 58-120L62-104 96-34C98-22 84-18 72-18L74 0 84 10 76 20 80 34 68 46C74 64 62 82 40 86L44 180H-84C-88 80-92-90-70-170Z",
        "#8d8073",
        spray(10, -120, 90, 90, CHALK, 0.95) +
          spray(-70, 20, 60, 190, SOOT, 0.9) +
          spray(40, 100, 60, 40, SOOT, 0.7),
      ) +
        patch("M4-108C24-116 50-114 64-104L70-84C50-90 34-84 24-70 12-76 4-90 4-108Z", SOOT) +
        limb(
          [
            [-36, -84, 24],
            [-40, -30, 22],
            [-34, 24, 24],
          ],
          "#6d6157",
        ) +
        limb(
          [
            [-32, -80, 9],
            [-35, -30, 8],
            [-31, 20, 9],
          ],
          BONE,
        ) +
        limb(
          [
            [50, 16, 9],
            [82, 14, 6],
          ],
          SOOT,
        ) +
        limb(
          [
            [66, -34, 8],
            [76, -24, 7],
          ],
          SOOT,
        ),
    );
  const hauler = (x) =>
    inPose("standing", {
      at: [x, 348],
      size: 0.32,
      look: 1,
      skin: COAL,
      light: HIDE,
      pelt: CREAM,
      hair: "short",
      chest: [26, -72],
      head: [48, -128],
      arms: [
        [
          [-10, -50],
          [-46, -44],
        ],
        [
          [0, -40],
          [-40, -34],
        ],
      ],
    });
  const crew = [344, 392, 440].map(hauler);
  return (
    spray(420, 120, 260, 170, "#c2662f", 0.85) +
    hand(560, 46, 0.52, 8, OCHRE) +
    pigment(
      shaded(oval(500, 118, 56, 54, BRIGHT), spray(490, 100, 50, 44, STRAW, 1)) +
        patch(
          "M-10 300C120 250 280 236 400 240 500 236 570 226 610 220V420H-10Z",
          SOOT,
          spray(380, 246, 260, 40, HIDE, 0.9),
        ) +
        colossus(528, 204, 0.36) +
        colossus(364, 180, 0.6) +
        colossus(144, 208, 1.06) +
        limb(
          [
            [176, 354, 10],
            [300, 336, 8],
            [452, 332, 8],
          ],
          OCHRE,
        ) +
        painted(crew) +
        patch("M-10 384C150 376 400 380 610 386V420H-10Z", COAL),
    ) +
    fineLines(
      lined(crew) +
        dots(
          [
            [110, 60],
            [130, 120],
            [150, 300],
            [96, 330],
            [180, 320],
            [120, 200],
          ],
          4,
          "#5d5248",
        ) +
        dots(
          [
            [240, 372],
            [280, 366],
            [500, 366],
            [540, 350],
            [570, 320],
            [480, 300],
            [560, 280],
          ],
          5,
          CLAY,
        ) +
        strokes(
          [
            [250, 60, 26, -6],
            [270, 84, 20, -6],
            [440, 40, 24, 4],
          ],
          5,
          RUST,
        ),
    )
  );
};

const steppedAltar = () => {
  const tier = (left, top, bottom, colour, light) =>
    patch(
      `M${left} ${top}C${left + 100} ${top - 4} ${500 - left} ${top + 4} ${600 - left} ${top}L${606 - left} ${bottom}H${left - 6}Z`,
      colour,
      spray(260, top, 200, 26, light, 1) + spray(330, bottom, 240, 22, SOOT, 0.8),
    );
  const horn = (look) =>
    placed(
      300 + look * 238,
      0,
      1,
      0,
      limb(
        [
          [0, 390, 38],
          [0, 190, 34],
        ],
        HIDE,
      ) +
        limb(
          [
            [-8, 380, 9],
            [-8, 200, 9],
          ],
          CLAY,
        ) +
        limb(
          [
            [-20, 208, 14],
            [20, 208, 14],
          ],
          OCHRE,
        ) +
        limb(
          [
            [-20, 232, 13],
            [20, 232, 13],
          ],
          BLOOD,
        ) +
        bulk(
          [
            [
              [0, 190, 40],
              [16, 140, 34],
              [14, 84, 24],
              [-18, 36, 7],
            ],
          ],
          SOOT,
          { light: HIDE, shade: COAL },
        ) +
        limbs(
          [
            [
              [4, 160, 11],
              [34, 156, 11],
            ],
            [
              [4, 138, 10],
              [32, 132, 10],
            ],
          ],
          CREAM,
        ),
      look,
    );
  return (
    spray(300, 120, 230, 170, "#d8894a", 0.55) +
    farHerd([
      ["stag", 150, 80, 0.24],
      ["stag", 452, 80, 0.24, -1],
    ]) +
    pigment(
      patch("M-10 386C150 378 440 380 610 388V420H-10Z", EARTH) +
        horn(1) +
        horn(-1) +
        tier(112, 312, 390, EARTH, HIDE) +
        tier(162, 252, 314, RED_OCHRE, RUST) +
        tier(210, 202, 254, EARTH, HIDE) +
        patch(
          "M224 158H376C370 188 344 206 300 206S230 188 224 158Z",
          COAL,
          spray(270, 164, 60, 16, HIDE, 1),
        ) +
        shaded(oval(182, 238, 24, 17, BRIGHT), spray(174, 230, 20, 14, STRAW, 1)) +
        shaded(oval(420, 238, 24, 17, BLOOD), spray(412, 230, 20, 14, RUST, 1)) +
        shaded(oval(136, 298, 20, 16, BLOOD), spray(130, 290, 18, 12, RUST, 1)) +
        limbs(
          [
            [
              [448, 300, 18],
              [482, 296, 12],
            ],
            [
              [456, 288, 14],
              [486, 284, 8],
            ],
          ],
          BRIGHT,
        ),
    ) +
    blaze(300, 168, 1.24) +
    fineLines(
      stroke("M236 236 252 218 268 236 284 218 300 236 316 218 332 236 348 218 364 236", 7, CREAM) +
        dots(
          [
            [196, 284],
            [230, 284],
            [264, 284],
            [300, 284],
            [336, 284],
            [370, 284],
            [404, 284],
          ],
          9,
          CREAM,
        ) +
        stroke(
          "M132 366 156 336 180 366 204 336 228 366 252 336 276 366 300 336 324 366 348 336 372 366 396 336 420 366 444 336 468 366",
          7,
          OCHRE,
        ) +
        dots(
          [
            [230, 90],
            [372, 76],
            [244, 50],
            [362, 40],
            [380, 118],
            [216, 124],
          ],
          4.4,
          BLOOD,
        ),
    )
  );
};

const poolOfSnake = () => {
  const [x, y] = [290, 256];
  const rim = around(26, x, y, 226, 112)
    .map(([px, py], k) => [
      py,
      shaded(
        oval(px, py, 27 + (k % 3) * 3, 20 + (k % 2) * 3, k % 3 === 0 ? "#8d8073" : BONE),
        spray(px - 7, py - 8, 22, 14, CHALK, 1) + spray(px + 6, py + 18, 28, 12, SOOT, 0.7),
      ),
    ])
    .sort(([a], [b]) => a - b)
    .map(([, art]) => art)
    .join("");
  const pole = (px, top, foot, size) =>
    limb(
      [
        [px, foot, 11 * size],
        [px, top, 11 * size],
      ],
      HIDE,
    ) +
    [-26, -13, 0, 13, 26]
      .map((dx, k) =>
        limb(
          [
            [px + dx * 0.3 * size, top, 12 * size],
            [px + dx * size, top + 34 * size, 12 * size],
            [px + dx * 1.1 * size, top + (68 + (k % 2) * 16) * size, 8 * size],
          ],
          [CREAM, BLOOD, OCHRE, CREAM, RUST][k],
        ),
      )
      .join("");
  const lamp = (px, py) =>
    patch(
      `M${px - 19} ${py - 4}H${px + 19}C${px + 14} ${py + 14} ${px - 14} ${py + 14} ${px - 19} ${py - 4}Z`,
      RED_OCHRE,
    );
  const lamps = [
    [82, 346],
    [196, 386],
    [330, 392],
    [452, 362],
  ];
  const visitor = inPose("standing", {
    at: [548, 236],
    size: 0.92,
    look: -1,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "long",
    arms: [
      [
        [38, -40],
        [58, -78],
      ],
      [
        [34, -34],
        [62, -70],
      ],
    ],
  });
  const snake = [
    [176, 282, 7],
    [204, 248, 19],
    [246, 262, 27],
    [282, 292, 29],
    [326, 280, 29],
    [340, 240, 27],
    [376, 212, 27],
    [410, 224, 30],
    [430, 238, 20],
  ];
  return (
    spray(290, 230, 330, 200, "#a8683c", 0.6) +
    hand(44, 48, 0.52, -10, OCHRE) +
    pigment(
      pole(96, 80, 220, 0.95) +
        pole(192, 44, 170, 1) +
        pole(296, 30, 160, 1.05) +
        pole(402, 44, 170, 1) +
        shaded(
          oval(x, y, 222, 108, BLOOD),
          spray(x, y - 60, 200, 50, SOOT, 0.9) + spray(x, y + 90, 190, 50, RUST, 0.7),
        ) +
        rim +
        bulk([snake], CREAM, { light: CHALK, shade: BONE }) +
        visitor.paint +
        lamps.map(([px, py]) => lamp(px, py)).join(""),
    ) +
    lamps.map(([px, py]) => blaze(px, py - 4, 0.24)).join("") +
    fineLines(
      visitor.lines +
        stroke(line(snake.slice(1, 8).map(([px, py]) => [px, py])), 4, BLOOD) +
        dots([[416, 220]], 4, COAL) +
        stroke("M438 240 456 246M456 246 466 240M456 246 464 254", 3, OCHRE) +
        stroke(
          "M118 236Q140 226 164 232M150 318Q190 336 236 336M360 330Q400 322 430 300M230 186Q260 176 300 178",
          5,
          OCHRE,
        ) +
        dots(
          [
            [36, 200],
            [30, 230],
            [540, 60],
            [560, 76],
            [500, 50],
          ],
          4,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Monuments: { seed: 322, draw: stoneHeads },
  Altar: { seed: 323, draw: steppedAltar },
  "Sacred Place": { seed: 324, draw: poolOfSnake },
};
