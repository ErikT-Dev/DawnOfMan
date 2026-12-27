import { stagAt } from "../background.mjs";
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
import { bulk, farHerd, fist, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, line, placed } from "../shapes.mjs";
import { fish } from "../small_parts.mjs";

const reedInWetClay = () => {
  const dent = ([x, y], k) =>
    placed(
      x,
      y,
      1.1,
      118 + k * 45,
      limb(
        [
          [0, -14, 24],
          [0, 30, 4],
        ],
        SOOT,
      ),
    );
  const writer = fist({
    at: [424, 108],
    size: 1.08,
    flip: -1,
    turn: 50,
    skin: COAL,
    light: HIDE,
    elbow: [-380, 10],
  });
  return (
    spray(240, 230, 300, 200, "#f0dcae", 0.5) +
    hand(42, 44, 0.5, -10, BLOOD) +
    farHerd([["stag", 556, 92, 0.24, -1]]) +
    pigment(
      patch("M-10 392C150 384 440 386 610 394V420H-10Z", HIDE) +
        patch(
          "M74 88C190 70 330 74 414 90 428 190 424 290 408 374 290 388 170 388 80 376 64 280 60 180 74 88Z",
          RED_OCHRE,
          spray(180, 140, 170, 100, RUST, 1) +
            spray(200, 130, 90, 50, CLAY, 0.8) +
            spray(330, 372, 200, 60, SOOT, 0.7),
        ) +
        around(8, 214, 238, 88, 84, 0.3, Math.PI * 2 + 0.3)
          .slice(0, 7)
          .map(dent)
          .join("") +
        oval(214, 238, 13, 12, SOOT) +
        limb(
          [
            [306, 214, 5],
            [330, 192, 17],
            [560, -10, 21],
          ],
          STRAW,
        ) +
        limb(
          [
            [334, 184, 5],
            [556, -14, 6],
          ],
          HIDE,
        ) +
        writer.paint +
        bulk(
          [
            [
              [-30, 366, 84],
              [30, 344, 66],
              [66, 326, 48],
            ],
            [
              [60, 304, 26],
              [96, 292, 23],
              [118, 290, 17],
            ],
            [
              [60, 334, 26],
              [98, 326, 23],
              [122, 324, 18],
            ],
            [
              [54, 360, 26],
              [92, 360, 23],
              [114, 358, 18],
            ],
          ],
          COAL,
          { light: HIDE },
        ),
    ) +
    fineLines(
      writer.lines +
        stroke("M4 330 20 372M18 324 34 364", 6, CREAM) +
        dots(
          [
            [440, 392],
            [470, 386],
            [420, 378],
            [452, 370],
            [36, 250],
            [30, 210],
            [44, 180],
          ],
          6,
          RUST,
        ) +
        dots(
          [
            [330, 226],
            [318, 240],
            [342, 214],
          ],
          4,
          CLAY,
        ) +
        stroke("M96 108Q240 90 392 108", 5, CLAY),
    )
  );
};

const paintedPebbles = () => {
  const spots = around(5, 300, 214, 206, 138, -Math.PI / 2, Math.PI * 1.5);
  const pebble = ([x, y], k) =>
    shaded(
      oval(x, y, 82, 62, k % 2 === 0 ? CREAM : BONE),
      spray(x - 20, y - 24, 70, 44, CHALK, 1) + spray(x + 24, y + 54, 80, 34, HIDE, 0.8),
    );
  const fish = limbs(
    [
      [
        [-44, 0, 10],
        [-10, 0, 34],
        [28, 0, 24],
        [46, 0, 10],
      ],
      [
        [-40, 0, 9],
        [-62, -20, 11],
      ],
      [
        [-40, 0, 9],
        [-62, 20, 11],
      ],
    ],
    BLOOD,
  );
  const bird = limbs(
    [
      [
        [-56, 14, 9],
        [-20, 8, 28],
        [16, -4, 26],
        [30, -18, 22],
      ],
      [
        [36, -18, 9],
        [52, -14, 4],
      ],
      [
        [-10, -2, 20],
        [-26, -34, 7],
      ],
      [
        [-4, 18, 6],
        [-6, 40, 6],
      ],
      [
        [8, 14, 6],
        [8, 38, 6],
      ],
    ],
    COAL,
  );
  const sun =
    oval(0, 0, 21, 20, RED_OCHRE) +
    strokes(
      around(9, 0, 0, 31, 30).map(([x, y]) => [x, y, x * 0.42, y * 0.42]),
      8,
      RED_OCHRE,
    );
  const snail = stroke(
    line(
      Array.from({ length: 40 }, (unused, k) => [
        Math.cos(k * 0.36) * (3 + k),
        Math.sin(k * 0.36) * (3 + k) * 0.94,
      ]),
    ),
    8,
    RED_OCHRE,
  );
  const at = (k, art, size = 1) => placed(spots[k][0], spots[k][1], size, 0, art);
  return (
    spray(300, 200, 320, 200, "#a4683a", 0.6) +
    farHerd(
      [
        ["stag", 70, 60, 0.24],
        ["stag", 536, 58, 0.24, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      spots.map(pebble).join("") +
        at(0, sun) +
        at(1, fish) +
        at(2, snail) +
        at(3, bird) +
        stagAt(spots[4][0] + 6, spots[4][1] + 8, 0.36, COAL),
    ) +
    hand(304, 232, 1.35, 0, OCHRE) +
    fineLines(
      oval(spots[1][0] + 34, spots[1][1] - 3, 4, 4, CREAM) +
        oval(spots[3][0] + 32, spots[3][1] - 20, 4, 4, CREAM) +
        dots(around(30, 300, 212, 104, 72), 4.4, RUST) +
        dots(
          [
            [300, 384],
            [270, 392],
            [330, 392],
            [30, 200],
            [570, 200],
            [40, 380],
            [560, 380],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const officialOnTheDais = () => {
  const official = inPose("sitting", {
    at: [92, 260],
    size: 1.2,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "bun",
    arms: [
      [
        [44, -36],
        [80, -30],
      ],
      [
        [50, -52],
        [94, -66],
      ],
    ],
  });
  const bearer = (x, skin, pelt) =>
    inPose("standing", {
      at: [x, 290],
      size: 0.7,
      look: -1,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt,
      hair: "short",
      arms: [
        [
          [-26, -120],
          [-6, -178],
        ],
        [
          [44, -120],
          [34, -178],
        ],
      ],
    });
  const queue = [bearer(382, COAL, OCHRE), bearer(470, RUST, CREAM), bearer(558, COAL, BLOOD)];
  const pot = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-15-46H15L12-30C40-16 44 14 20 40H-20C-44 14-40-16-12-30Z",
        colour,
        spray(-12, -10, 26, 34, light, 1) + spray(18, 36, 34, 24, SOOT, 0.7),
      ),
    );
  return (
    spray(130, 160, 220, 180, "#c88a58", 0.5) +
    hand(236, 50, 0.52, 8, BLOOD) +
    farHerd([["stag", 330, 62, 0.26, -1]]) +
    pigment(
      patch("M-10 384H610V420H-10Z", EARTH) +
        patch("M-10 320H316V354H346V396H-10Z", SOOT, spray(150, 320, 200, 24, HIDE, 1)) +
        patch("M54 262H132V326H54Z", BRIGHT, spray(80, 270, 40, 30, STRAW, 1)) +
        official.paint +
        patch(
          "M176 224H322V322H190Z",
          RED_OCHRE,
          spray(220, 240, 70, 40, RUST, 1) + spray(300, 316, 90, 40, SOOT, 0.7),
        ) +
        limb(
          [
            [172, 220, 17],
            [330, 220, 17],
          ],
          HIDE,
        ) +
        pot(300, 176, 0.86, OCHRE, CHALK) +
        shaded(oval(216, 200, 27, 20, CLAY), spray(208, 192, 20, 12, CHALK, 1)) +
        limb(
          [
            [204, 176, 13],
            [206, 192, 15],
          ],
          CREAM,
        ) +
        painted(queue) +
        pot(366, 124, 0.9, RUST, STRAW) +
        patch("M424 112H486L476 160H434Z", HIDE, spray(444, 120, 30, 26, CLAY, 1)) +
        [434, 455, 476, 444, 466]
          .map((x, k) =>
            shaded(oval(x, k < 3 ? 108 : 94, 13, 12, RED_OCHRE), spray(x - 3, 90, 10, 14, RUST, 1)),
          )
          .join("") +
        patch(
          "M524 94C506 112 500 146 514 162H570C584 146 578 112 558 94L566 78H516Z",
          BRIGHT,
          spray(530, 110, 30, 30, CHALK, 1) + spray(560, 160, 40, 24, HIDE, 0.8),
        ),
    ) +
    fineLines(
      official.lines +
        lined(queue) +
        stroke(
          "M192 262 208 246 224 262 240 246 256 262 272 246 288 262 304 246 318 262",
          6,
          CREAM,
        ) +
        dots(
          [
            [210, 296],
            [240, 296],
            [270, 296],
            [300, 296],
          ],
          5,
          OCHRE,
        ) +
        stroke("M520 96H562", 7, BLOOD) +
        stroke("M430 134Q455 142 480 134", 5, OCHRE) +
        dots(
          [
            [20, 340],
            [70, 338],
            [120, 340],
            [170, 338],
            [220, 340],
            [270, 338],
          ],
          5,
          CLAY,
        ) +
        dots(
          [
            [72, 196],
            [92, 190],
            [78, 214],
            [100, 208],
          ],
          4,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Writing: { seed: 362, draw: reedInWetClay },
  "Symbol System": { seed: 363, draw: paintedPebbles },
  Administration: { seed: 364, draw: officialOnTheDais },
};
