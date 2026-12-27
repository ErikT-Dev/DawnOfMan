import { bison, ground, stagAt } from "../background.mjs";
import { person, turned } from "../figures.mjs";
import {
  H,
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
import { BLOOD, CLAY, COAL, CREAM, HIDE, OCHRE, RED_OCHRE, RUST } from "../palette.mjs";
import { patch } from "../patches.mjs";
import { around, limb, limbs, line, placed } from "../shapes.mjs";

const birdMask = () => {
  const healer = person({
    size: 1.34,
    skin: "#2a140c",
    light: "#8a4a2c",
    pelt: "#a4391e",
    hip: [156, 262],
    chest: [166, 152],
    head: [186, 96],
    arms: [
      [
        [228, 218],
        [270, 268],
      ],
      [
        [236, 204],
        [322, 222],
      ],
    ],
    legs: [
      [
        [208, 306],
        [192, 374],
        [232, 384],
      ],
      [
        [134, 326],
        [108, 380],
        [146, 390],
      ],
    ],
    skirt: 0.7,
  });
  const patient = turned(
    person({
      size: 0.96,
      skin: "#b8602e",
      pelt: "#d8a04c",
      light: "#e8a060",
      hip: [0, 0],
      chest: [0, -80],
      head: [4, -128],
      eye: "#b8602e",
      arms: [
        [
          [-22, -34],
          [-18, 12],
        ],
        [
          [26, -36],
          [24, 10],
        ],
      ],
      legs: [
        [
          [2, 60],
          [-4, 116],
          [20, 120],
        ],
        [
          [-6, 62],
          [-12, 118],
          [14, 124],
        ],
      ],
    }),
    420,
    342,
    1,
    90,
    -1,
  );
  const mask =
    fill(
      "M140 84C140 40 176 22 210 32 240 40 246 62 270 78 318 96 356 122 386 158 340 144 300 136 256 134 226 144 178 146 154 130 142 118 138 102 140 84Z",
      CREAM,
    ) +
    fill("M250 104C300 108 344 130 386 158 340 144 300 136 256 134Z", "#d8862e") +
    limbs(
      [
        [
          [158, 50, 10],
          [128, 24, 20],
          [96, 14, 5],
        ],
        [
          [148, 68, 10],
          [108, 54, 21],
          [68, 54, 5],
        ],
        [
          [142, 90, 10],
          [102, 90, 20],
          [62, 104, 5],
        ],
        [
          [178, 36, 10],
          [164, 10, 17],
          [150, -10, 5],
        ],
      ],
      COAL,
    );
  const cape = [
    [118, 146, 60, 266],
    [132, 150, 84, 288],
    [148, 160, 106, 300],
  ]
    .map(([x, y, toX, toY]) =>
      limb(
        [
          [x, y, 26],
          [(x + toX) / 2 - 12, (y + toY) / 2, 32],
          [toX, toY, 9],
        ],
        "#5a2414",
      ),
    )
    .join("");
  return (
    spray(230, 190, 270, 220, "#d8a878", 0.75) +
    hand(556, 60, 0.56, 10, "#a4391e") +
    pigment(
      ground(396, "#4a2a1c") +
        cape +
        healer.paint +
        mask +
        limb(
          [
            [318, 196, 13],
            [366, 250, 13],
          ],
          "#6a3018",
        ) +
        shaded(oval(386, 268, 34, 30, "#c8782a"), spray(376, 256, 26, 22, "#f4d890", 0.8)) +
        limbs(
          [
            [
              [322, 212, 14],
              [340, 208, 15],
              [348, 220, 11],
            ],
            [
              [318, 226, 14],
              [340, 226, 15],
              [352, 238, 11],
            ],
          ],
          "#2a140c",
        ) +
        fill("M296 366C390 356 500 358 588 364V390C500 396 390 396 296 390Z", "#5a2414") +
        patient.paint,
    ) +
    fineLines(
      healer.lines +
        patient.lines +
        oval(212, 112, 27, 25, CREAM) +
        `<circle cx="206" cy="78" r="17" fill="#a4391e"/><circle cx="206" cy="78" r="8" fill="${COAL}"/>` +
        stroke("M160 108 184 112M158 96 176 98M266 118Q320 126 372 152", 5, "#8c2a17") +
        stroke("M368 284 404 254M370 254 402 284M386 240V296", 4.5, "#5a1f10") +
        stroke(
          "M430 246Q440 264 430 286M446 236Q462 264 446 296M398 226Q382 220 366 226",
          5.5,
          "#8c2a17",
        ) +
        stroke(
          "M492 296C476 272 512 250 494 226S512 180 496 140M540 296C524 272 560 250 542 226S560 180 544 140",
          8,
          "#7a6a5e",
        ) +
        [
          [150, 176],
          [170, 182],
          [190, 178],
        ]
          .map(([x, y]) => fill(`M${x - 5} ${y}H${x + 5}L${x + 3} ${y + 22}Z`, CREAM))
          .join(""),
    )
  );
};

const antleredDancer = () => {
  const SKIN = "#17100c";
  const body =
    limbs(
      [
        [
          [276, 262, 52],
          [222, 286, 42],
          [204, 352, 28],
          [172, 362, 17],
        ],
        [
          [318, 262, 52],
          [382, 268, 42],
          [362, 330, 28],
          [392, 350, 17],
        ],
        [
          [298, 270, 78],
          [300, 226, 74],
          [300, 184, 92],
        ],
        [
          [262, 180, 36],
          [208, 200, 30],
          [188, 150, 22],
        ],
        [
          [338, 180, 36],
          [396, 200, 30],
          [418, 152, 22],
        ],
      ],
      SKIN,
    ) +
    strokes(
      [
        [188, 150, -14, -18],
        [188, 150, 2, -24],
        [188, 150, 16, -16],
        [418, 152, -14, -18],
        [418, 152, 0, -24],
        [418, 152, 16, -16],
      ],
      9,
      SKIN,
    );
  const antler = (side) =>
    limbs(
      [
        [
          [300 + side * 20, 86, 17],
          [300 + side * 66, 62, 15],
          [300 + side * 96, 8, 6],
        ],
        [
          [300 + side * 52, 72, 11],
          [300 + side * 48, 44, 9],
          [300 + side * 36, 16, 5],
        ],
        [
          [300 + side * 76, 50, 11],
          [300 + side * 112, 48, 9],
          [300 + side * 138, 24, 5],
        ],
        [
          [300 + side * 60, 68, 11],
          [300 + side * 98, 78, 9],
          [300 + side * 126, 66, 5],
        ],
      ],
      CREAM,
    );
  const mask =
    fill(
      "M300 74C336 74 350 98 346 124 340 156 322 178 300 184 278 178 260 156 254 124 250 98 264 74 300 74Z",
      "#d8963a",
    ) +
    fill("M258 100 226 84 254 122ZM342 100 374 84 346 122Z", "#d8963a") +
    oval(280, 116, 19, 19, CREAM) +
    oval(320, 116, 19, 19, CREAM) +
    fill("M292 132H308L300 154Z", COAL);
  const tail = Array.from({ length: 7 }, (unused, k) => [
    [336, 282, 12],
    [402 + k * 6, 268 - k * 4, 10],
    [446 + k * 9, 308 - k * 9, 8],
    [452 + k * 14, 370 - k * 13, 4],
  ]);
  const drum = (x, y) =>
    fill(`M${x - 36} ${y}H${x + 36}L${x + 26} ${y + 50}H${x - 26}Z`, "#6a1c10") +
    oval(x, y, 37, 13, CREAM);

  return (
    spray(300, 190, 230, 220, "#f8cc90", 0.9) +
    `<g opacity=".85">${fineLines(stagAt(84, 96, 0.4, CREAM) + stagAt(110, 226, 0.26, "#f0d0a0") + bison(516, 100, 0.85, CREAM, "#c89060", -1) + bison(510, 212, 0.55, "#f0d0a0", "#a4683a", -1))}</g>` +
    hand(44, 214, 0.5, -10, "#8c2a17") +
    pigment(
      ground(392, "#4a1a0e") +
        limbs(tail, "#6a1c10") +
        body +
        fill("M254 234H346L366 296 336 282 320 306 300 286 280 306 264 282 234 296Z", "#a42a16") +
        antler(-1) +
        antler(1) +
        mask +
        drum(78, 338) +
        drum(532, 338),
    ) +
    fineLines(
      dots(
        [
          [280, 116],
          [320, 116],
        ],
        9,
        COAL,
      ) +
        stroke(
          "M264 90Q280 82 294 96M336 90Q320 82 306 96M284 164 292 170M316 164 308 170",
          4.5,
          "#6a1c10",
        ) +
        stroke("M268 198 300 212 332 198M272 214 300 228 328 214", 5, CREAM) +
        stroke(
          "M206 306 230 316M200 322 224 332M356 296 380 304M352 312 376 318M204 172 184 178M398 178 418 182",
          6,
          CREAM,
        ) +
        stroke(
          "M50 350 60 380 72 350 82 380 94 350 104 380M504 350 514 380 526 350 536 380 548 350 558 380",
          4,
          "#e8b04c",
        ) +
        dots(around(12, 300, 238, 40, 3, 0, 3.14), 4, CREAM),
    )
  );
};

const dissolvingFace = () => {
  const roll = chance(31);
  const spiral = (x, y, r, turn, way = 1) =>
    line(
      Array.from({ length: 30 }, (unused, k) => [
        x + (way * Math.cos(turn + k * 0.52) * (r * k)) / 29,
        y + (Math.sin(turn + k * 0.52) * (r * k)) / 29,
      ]),
    );
  const crumbled = Array.from({ length: 190 }, () => {
    const out = roll();
    const level = roll() * 2 - 1;
    const x = 296 + out ** 0.8 * 250;
    const y = 200 + level * (172 - out * 40);
    return { x, y, r: 17 - out * 13, k: Math.floor(roll() * 4) };
  }).filter(({ x, y }) => Math.hypot((x - 400) / 60, (y - 156) / 56) > 1);
  const button = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      around(7, 0, 0, 24, 20)
        .map(([petalX, petalY]) => oval(petalX, petalY, 13, 12, OCHRE))
        .join("") +
        oval(0, 0, 17, 14, HIDE) +
        dots([[0, 0]], 7, CREAM),
    );
  const half =
    "M306 22C214 18 156 88 160 178 166 270 228 356 306 386L318 340 296 300 322 262 300 226 316 186 292 150 318 110 298 70Z";
  return (
    spray(250, 200, 260, 220, "#b8743e", 0.6) +
    hand(48, 340, 0.56, -10, RUST) +
    pigment(
      crumbled
        .map(({ x, y, r, k }) => oval(x, y, r, r * 0.86, [RUST, RED_OCHRE, OCHRE, RUST][k]))
        .join("") +
        patch(
          half,
          RUST,
          spray(200, 290, 80, 120, BLOOD, 0.9) + spray(250, 90, 80, 60, CLAY, 0.9),
        ) +
        stroke(spiral(236, 158, 56, 0.4), 11, COAL) +
        stroke(spiral(404, 158, 58, 2.7, -1), 11, CREAM) +
        limb(
          [
            [310, 170, 12],
            [330, 236, 22],
            [298, 250, 14],
          ],
          BLOOD,
        ) +
        patch(
          "M226 292C260 272 330 276 372 296 346 332 266 334 226 292Z",
          COAL,
          spray(300, 306, 50, 16, BLOOD, 0.8),
        ) +
        stroke(spiral(76, 92, 44, 0), 9, OCHRE) +
        button(80, 226, 1.1) +
        button(528, 356, 1.1) +
        button(456, 376, 0.8) +
        button(132, 366, 0.8),
    ) +
    fineLines(
      stroke("M248 294V304M270 288V304M292 286V304M314 287V304M336 290V304", 7, CREAM) +
        strokes(
          [0, 1, 2, 3].map((k) => [184 + k * 6, 226 + k * 14, 30, 7]),
          6,
          CREAM,
        ) +
        dots(around(11, 306, 200, 168, 194, 3.3, 4.7), 6, CREAM) +
        dots(around(8, 270, 74, 40, 26), 5, COAL) +
        stroke("M510 60 560 48M520 90 580 84M500 32 540 14", 6, OCHRE) +
        dots(
          crumbled.filter((unused, k) => k % 9 === 0).map(({ x, y }) => [x + 20, y - 8]),
          4,
          CREAM,
        ),
    )
  );
};

export const TECHS = {
  "Medicine Man": { seed: 85, draw: birdMask },
  Shamanism: { seed: 86, draw: antleredDancer },
  Psychedelics: { seed: 87, draw: dissolvingFace },
};
