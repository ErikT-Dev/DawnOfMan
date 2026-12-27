import { bison, ground, stagAt, villager } from "../background.mjs";
import { lined, painted, person } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import {
  chance,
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
import { BLOOD, BONE, CHALK, COAL, CREAM, HIDE } from "../palette.mjs";
import { bulk } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const scoopedEarth = () => {
  const next = chance(77);
  const soil = fill(
    "M-10 178C60 160 130 170 186 176L420 176C480 166 550 164 610 180L610 420-10 420Z",
    "#d8a04c",
  );
  const hole = fill(
    "M128 172C132 250 122 336 186 380 250 408 370 406 424 376 484 330 470 240 478 172 400 186 220 186 128 172Z",
    COAL,
  );
  const pebbles = Array.from({ length: 34 }, () => [next() * 600, 212 + next() * 190]).filter(
    ([x]) => x < 146 || x > 456,
  );
  const arms = limbs(
    [
      [
        [58, -30, 92],
        [130, 90, 72],
        [226, 238, 54],
      ],
      [
        [220, 226, 54],
        [250, 272, 56],
        [290, 304, 46],
      ],
      [
        [548, -30, 92],
        [474, 90, 72],
        [380, 238, 54],
      ],
      [
        [386, 226, 54],
        [356, 272, 56],
        [316, 304, 46],
      ],
      [
        [236, 236, 24],
        [262, 222, 20],
        [272, 204, 15],
      ],
      [
        [370, 236, 24],
        [344, 222, 20],
        [334, 204, 15],
      ],
    ],
    CREAM,
  );
  const heap = fill(
    "M214 262C226 206 262 170 304 164 346 170 380 206 392 262 380 300 340 316 304 316 268 316 228 300 214 262Z",
    "#b8602e",
  );
  const finger = (side, k) => {
    const joints = [
      [304 + side * (92 - k * 10), 262 + k * 25, 27],
      [304 + side * (56 - k * 5), 272 + k * 25, 24],
      [304 + side * (17 - k), 266 + k * 24, 17],
    ];
    return bulk([joints], BONE, { light: CHALK, shade: HIDE });
  };
  const hands = [3, 2, 1, 0].map((k) => finger(-1, k) + finger(1, k)).join("");
  const clods = [
    [300, 60, 24, 17],
    [252, 100, 17, 12],
    [346, 96, 18, 14],
    [288, 128, 12, 9],
    [326, 26, 13, 10],
    [262, 34, 11, 8],
    [366, 48, 9, 7],
    [226, 66, 9, 7],
  ]
    .map(([x, y, rx, ry]) => stone(x, y, rx, ry, "#b8702e", "#f0c878"))
    .join("");
  return (
    spray(300, 110, 220, 140, "#d8904a", 0.6) +
    `<g opacity=".75">${fineLines(bison(566, 132, 0.52, "#d8a04c", "#2a0e06", -1) + stagAt(42, 128, 0.18, "#d8a04c"))}</g>` +
    hand(40, 52, 0.56, -10, "#e0a848") +
    pigment(
      shaded(
        soil,
        spray(90, 390, 160, 70, "#7a3a16", 0.9) +
          spray(520, 390, 160, 70, "#7a3a16", 0.9) +
          spray(300, 180, 330, 20, "#f0cf80", 0.7),
      ) +
        hole +
        clods +
        shaded(
          arms,
          spray(90, 60, 60, 120, "#a4683a", 0.7) + spray(516, 60, 60, 120, "#a4683a", 0.7),
        ) +
        shaded(heap, spray(296, 214, 60, 30, "#e8a860", 0.9)) +
        hands +
        limb(
          [
            [476, 262, 13],
            [502, 244, 14],
            [524, 268, 14],
            [548, 286, 13],
            [572, 264, 8],
          ],
          "#d87a5a",
        ),
    ) +
    fineLines(
      stroke(
        "M108 34 148 16M118 52 160 34M128 70 172 50M498 34 458 16M488 52 446 34M478 70 434 50",
        6,
        BLOOD,
      ) +
        dots(
          [
            [170, 110],
            [180, 126],
            [190, 142],
            [436, 110],
            [426, 126],
            [416, 142],
          ],
          6,
          COAL,
        ) +
        pebbles
          .map(([x, y], k) =>
            oval(x, y, 5 + (k % 4) * 2, 4 + (k % 3), k % 2 === 0 ? "#6a3016" : "#f0d8a0"),
          )
          .join("") +
        stroke(
          "M484 250 488 262M498 238 500 251M514 252 508 262M530 268 524 279M548 280 548 292",
          3,
          "#8c2a17",
        ) +
        strokes(tufts(6, 18, 0, 172, 160, 6, 1, -18), 3, COAL) +
        strokes(tufts(8, 18, 446, 172, 150, 6, 1, -18), 3, COAL) +
        stroke(
          "M66 200 74 236 62 262M74 236 90 254M130 196 124 222M548 190 540 214",
          3.4,
          "#5a2412",
        ),
    )
  );
};

const hangingRoots = () => {
  const tuber = (x, y, size, turn, colour) => {
    const body = fill(
      "M-6-96C-34-84-52-30-50 14-46 66-22 100-4 136 0 158-6 172 4 190 14 168 12 150 20 130 44 92 54 50 48 6 44-40 32-84 8-96Z",
      colour,
    );
    return {
      paint: placed(
        x,
        y,
        size,
        turn,
        shaded(
          body,
          spray(-18, -10, 26, 70, "#f0a868", 0.95) + spray(38, 60, 26, 80, "#3a140a", 0.9),
        ),
      ),
      lines: placed(
        x,
        y,
        size,
        turn,
        stroke(
          "M-34-40Q-10-28 8-36M-20 0Q12 12 38 0M-44 34Q-22 44-6 38M-10 74Q8 82 26 74M-16 108Q-2 114 8 108M10-62Q22-56 34-62",
          4.5,
          "#3a140a",
        ) +
          stroke(
            "M-46 20-70 28M44 40 66 52M-24 90-44 104M22 118 38 132M-40-48-60-46",
            3.4,
            "#5a2412",
          ),
      ),
    };
  };
  const roots = [
    tuber(166, 252, 0.86, 10, "#a4502a"),
    tuber(304, 264, 1, 0, "#8c2f18"),
    tuber(440, 250, 0.86, -10, "#b8662e"),
  ];
  const leaf = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      fill("M0 0C-30-20-36-62 0-104 36-62 30-20 0 0Z", COAL) +
        stroke("M0-6V-88M0-30-15-46M0-30 15-46M0-54-13-68M0-54 13-68", 4, "#cbbfae"),
    );
  const leaves = [
    [304, 122, 1.05, 0],
    [292, 126, 1, -42],
    [316, 126, 1, 42],
    [176, 128, 0.9, -34],
    [180, 128, 0.94, 6],
    [430, 128, 0.94, -6],
    [434, 128, 0.9, 34],
    [168, 130, 0.76, -78],
    [442, 130, 0.76, 78],
  ]
    .map((spot) => leaf(...spot))
    .join("");
  const mole =
    oval(62, 326, 42, 26, "#2a1a14") +
    fill("M90 308 122 330 92 344Z", "#2a1a14") +
    limbs(
      [
        [
          [84, 342, 15],
          [104, 358, 12],
        ],
        [
          [40, 344, 15],
          [34, 358, 11],
        ],
      ],
      "#d88a70",
    ) +
    oval(122, 330, 6, 5, "#d88a70");
  return (
    fill("M0 146 600 146 600 408 0 408Z", "#8a5a34", 'opacity=".45" filter="url(#melt)"') +
    spray(300, 260, 260, 150, "#e8c08a", 0.7) +
    `<g opacity=".8">${fineLines(bison(58, 104, 0.55, "#9a5a3a", "#2a1a12") + villager(560, 112, 0.84, "#5e3e2e", "#a4683a", -1))}</g>` +
    hand(560, 350, 0.62, 10, "#93301b") +
    pigment(
      stroke("M8 146C120 138 220 152 320 146S500 140 592 148", 10, "#4a2414") +
        limbs(
          [
            [
              [172, 178, 26],
              [176, 126, 16],
            ],
            [
              [304, 178, 28],
              [304, 118, 17],
            ],
            [
              [434, 178, 26],
              [432, 126, 16],
            ],
          ],
          "#5a2412",
        ) +
        leaves +
        painted(roots) +
        mole +
        limb(
          [
            [548, 52, 13],
            [530, 160, 16],
            [512, 290, 6],
          ],
          "#4a2414",
        ),
    ) +
    fineLines(
      lined(roots) +
        oval(92, 322, 4, 3.4, CREAM) +
        stroke("M112 336 128 346M114 330 134 332", 2.4, "#2a1a14") +
        stroke("M104 358 110 366M104 358 114 360M34 358 28 366M34 358 38 367", 3, "#d88a70") +
        strokes(tufts(9, 40, 6, 144, 588, 5, 1, -15), 2.8, "#4a2414") +
        dots(
          [
            [100, 200],
            [118, 214],
            [90, 226],
            [236, 380],
            [252, 390],
            [376, 384],
            [392, 372],
            [500, 330],
            [516, 342],
            [486, 380],
            [60, 252],
            [230, 176],
            [372, 180],
          ],
          4.4,
          "#5a2f1a",
        ),
    )
  );
};

const claySupper = () => {
  const eater = person({
    size: 1.5,
    skin: "#8c2f18",
    light: "#dc8a50",
    shade: "#3a140a",
    pelt: COAL,
    hip: [132, 330],
    chest: [150, 196],
    head: [182, 108],
    turn: -4,
    arms: [
      [
        [226, 272],
        [300, 304],
      ],
      [
        [246, 226],
        [252, 150],
      ],
    ],
    legs: [
      [
        [244, 336],
        [150, 382],
        [110, 390],
      ],
      [
        [226, 356],
        [120, 388],
        [80, 392],
      ],
    ],
    skirt: 0.5,
  });
  const bank = fill(
    "M352 420C340 370 372 330 366 290 376 250 400 236 404 200 430 160 480 168 520 148 560 140 590 146 620 140L620 420Z",
    "#efe3c8",
  );
  const parrot = (x, y, size, colour, wing, flip) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [0, 34, 24],
          [18, 80, 16],
          [26, 118, 6],
        ],
        wing,
      ) +
        oval(0, 4, 25, 38, colour) +
        oval(-12, -36, 22, 21, colour) +
        fill("M-28-46C-50-42-50-22-38-12-36-24-30-28-26-28Z", COAL) +
        fill("M6-14C32-6 34 40 16 62 2 44-6 10 6-14Z", wing) +
        oval(-15, -40, 7, 6.5, CREAM) +
        dots([[-16, -40]], 3.4, COAL),
      flip,
    );
  return (
    spray(180, 200, 230, 210, "#f0cc80", 0.7) +
    `<g opacity=".7">${fineLines(stagAt(310, 50, 0.2, "#7a3a20") + stagAt(362, 58, 0.17, "#7a3a20") + bison(552, 50, 0.6, "#7a3a20", "#2a140c", -1))}</g>` +
    hand(48, 84, 0.62, -12, "#8c2a17") +
    pigment(
      ground(396, "#6a3018") +
        shaded(
          bank,
          spray(600, 360, 190, 90, "#8a5a34", 0.9) +
            stroke(
              "M396 226C450 200 520 210 610 196M374 284C440 258 530 270 610 256M360 342C430 318 520 330 610 316",
              9,
              "#c8a478",
            ),
        ) +
        eater.paint +
        oval(252, 128, 33, 15, "#f6ecd4") +
        parrot(468, 214, 1.05, "#a43c1e", "#17100c", 1) +
        parrot(560, 262, 0.86, "#17100c", "#a43c1e", 1),
    ) +
    fineLines(
      eater.lines +
        oval(216, 138, 12, 8, "#f6ecd4") +
        dots(
          [
            [238, 112],
            [254, 106],
            [268, 114],
            [288, 150],
            [294, 166],
            [282, 178],
            [330, 340],
            [344, 352],
            [324, 360],
          ],
          6,
          "#f6ecd4",
        ) +
        stroke("M452 250 460 262M472 254 474 266M548 294 556 304", 4, "#d8a04c") +
        strokes(tufts(9, 34, 10, 392, 340, 12, 2, -15), 2.8, "#4a2010"),
    )
  );
};

export const TECHS = {
  Digging: { seed: 30, draw: scoopedEarth },
  "Tubers Eating": { seed: 31, draw: hangingRoots },
  "Eating Earth": { seed: 32, draw: claySupper },
};
