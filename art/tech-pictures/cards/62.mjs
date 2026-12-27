import { openHand, person } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import { fur } from "../fur.mjs";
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
import { farHerd, patch } from "../patches.mjs";
import { limb, limbs, placed, shape, within } from "../shapes.mjs";
import { puffs } from "../workshop_parts.mjs";

const smokedCone = () => {
  const puffs = [
    [300, 74, 70, 44],
    [230, 44, 80, 42],
    [372, 40, 84, 42],
    [160, 24, 74, 34],
    [450, 20, 80, 34],
    [300, 16, 90, 36],
  ];
  const cone =
    "M262 104C286 96 314 96 338 104 366 190 402 270 444 338L416 330 390 350 360 332 330 354 300 334 270 354 240 332 210 350 184 330 156 338C198 270 234 190 262 104Z";
  return (
    spray(300, 250, 260, 170, "#d8a878", 0.75) +
    hand(48, 336, 0.56, -10, BLOOD) +
    farHerd([
      ["stag", 72, 170, 0.28],
      ["stag", 128, 186, 0.22],
      ["bison", 530, 180, 0.52, -1],
    ]) +
    pigment(
      `<g opacity=".88">${puffs.map(([x, y, rx, ry]) => shaded(oval(x, y, rx, ry, "#5c4a3e"), spray(x - 10, y - 12, rx * 0.8, ry * 0.8, BONE, 0.6))).join("")}</g>` +
        patch(
          "M130 372C200 344 400 344 470 372 440 404 160 404 130 372Z",
          COAL,
          spray(300, 356, 130, 26, RED_OCHRE, 0.95),
        ) +
        [
          [200, 374],
          [250, 386],
          [306, 380],
          [362, 388],
          [412, 374],
        ]
          .map(([x, y]) => stone(x, y, 21, 13, BLOOD, RUST))
          .join("") +
        limbs(
          [
            [
              [272, 110, 12],
              [250, 66, 9],
            ],
            [
              [300, 104, 12],
              [304, 56, 9],
            ],
            [
              [328, 110, 12],
              [352, 68, 9],
            ],
          ],
          SOOT,
        ) +
        patch(
          cone,
          BRIGHT,
          spray(250, 220, 60, 130, STRAW, 0.9) +
            spray(400, 300, 70, 130, HIDE, 0.95) +
            spray(300, 350, 170, 40, SOOT, 0.75) +
            spray(300, 104, 60, 40, SOOT, 0.7),
        ) +
        [
          [92, 360, -16],
          [62, 384, 20],
          [512, 356, 14],
          [546, 382, -18],
        ]
          .map(([x, y, turn]) =>
            placed(
              x,
              y,
              1,
              turn,
              shaded(oval(0, 0, 19, 26, HIDE), spray(-6, -10, 14, 16, CLAY, 0.8)),
            ),
          )
          .join(""),
    ) +
    fineLines(
      stroke("M300 108C296 180 304 260 300 330", 5, SOOT) +
        strokes(
          [126, 156, 186, 216, 246, 276, 306].map((y) => [288, y + 4, 24, -8]),
          6,
          CREAM,
        ) +
        within(
          fill(cone, COAL),
          fur(6, 34, 170, 130, 110, 200, -5, 16, 3, [HIDE]) +
            fur(12, 34, 320, 130, 110, 200, 5, 16, 3, [HIDE]),
        ) +
        `<g opacity=".85">${stroke("M196 58C176 30 216 14 226 36 230 50 212 54 210 44M330 70C312 38 356 22 364 48 366 62 346 64 346 54M436 48C420 22 456 8 466 30 468 44 450 46 450 38M268 44C254 22 284 8 292 26", 6, CREAM)}</g>` +
        [
          [92, 360, -16],
          [62, 384, 20],
          [512, 356, 14],
          [546, 382, -18],
        ]
          .map(([x, y, turn]) =>
            placed(x, y, 1, turn, stroke("M-14-8 0-2 14-8M-16 4 0 10 16 4", 4, COAL)),
          )
          .join(""),
    )
  );
};

const handsOnSkin = () => {
  const left = openHand({
    at: [206, 286],
    size: 1.12,
    turn: 14,
    flip: -1,
    skin: COAL,
    light: EARTH,
    long: 170,
  });
  const right = openHand({
    at: [394, 286],
    size: 1.12,
    turn: -14,
    skin: COAL,
    light: EARTH,
    long: 170,
  });
  const skin =
    "M64 60C110 78 150 60 190 72 260 88 350 86 410 72 452 60 490 78 538 60 558 90 528 128 526 170 528 230 552 280 546 322 500 330 470 306 430 316 340 336 260 336 170 316 130 306 100 330 54 322 48 280 72 230 74 170 72 128 42 90 64 60Z";
  return (
    spray(300, 200, 330, 200, "#c2662f", 0.5) +
    hand(44, 366, 0.54, -10, STRAW) +
    hand(558, 366, 0.54, 10, STRAW) +
    farHerd(
      [
        ["stag", 60, 30, 0.18],
        ["stag", 540, 30, 0.18, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        skin,
        CREAM,
        spray(300, 320, 280, 50, CLAY, 0.85) +
          spray(70, 200, 40, 170, CLAY, 0.75) +
          spray(534, 200, 40, 170, CLAY, 0.75),
      ) +
        limb(
          [
            [150, 176, 26],
            [230, 120, 46],
            [320, 128, 54],
            [400, 116, 44],
            [452, 172, 24],
          ],
          OCHRE,
        ) +
        patch(
          "M228 14C260 6 340 6 372 14 370 56 344 84 300 86 256 84 230 56 228 14Z",
          SOOT,
          spray(270, 40, 40, 40, HIDE, 0.95),
        ) +
        shaded(oval(300, 16, 74, 20, STRAW), spray(284, 10, 40, 12, CHALK, 0.95)) +
        left.paint +
        right.paint,
    ) +
    fineLines(
      left.lines +
        right.lines +
        stroke("M250 112C280 100 320 104 346 116M262 136C290 126 316 130 336 140", 6, CHALK) +
        stroke("M96 118 122 112M100 138 126 132M478 112 504 118M474 132 500 138", 6, OCHRE) +
        dots(
          [
            [118, 236],
            [134, 252],
            [112, 262],
            [482, 236],
            [466, 252],
            [488, 262],
          ],
          5,
          CLAY,
        ) +
        within(
          fill(skin, COAL),
          stroke("M52 90C72 130 78 220 58 310M548 90C528 130 522 220 542 310", 5, HIDE),
        ),
    )
  );
};

const scraperOnHide = () => {
  const woman = person({
    size: 1.02,
    skin: "#7a2414",
    light: "#e08a50",
    pelt: "#17100c",
    look: 1,
    hair: "bun",
    mark: "#f8f0dc",
    turn: 18,
    hip: [118, 238],
    chest: [184, 178],
    head: [236, 132],
    arms: [
      [
        [252, 214],
        [312, 238],
      ],
      [
        [232, 236],
        [296, 262],
      ],
    ],
    legs: [
      [
        [172, 306],
        [104, 326],
        [80, 312],
      ],
      [
        [190, 316],
        [116, 350],
        [84, 346],
      ],
    ],
  });
  const pegs = [
    [196, 384],
    [560, 398],
    [592, 252],
    [482, 88],
    [330, 142],
    [370, 402],
  ];
  return (
    spray(300, 220, 310, 200, "#f8e4a8", 0.7) +
    hand(552, 56, 0.56, 10, BLOOD) +
    farHerd([
      ["bison", 330, 50, 0.46, -1],
      ["bison", 396, 60, 0.36, -1],
    ]) +
    pigment(
      shaded(
        fill(
          shape([
            [430, 120],
            [474, 92],
            [500, 112],
            [496, 164],
            [540, 206],
            [588, 244],
            [580, 272],
            [528, 286],
            [534, 340],
            [558, 384],
            [530, 398],
            [470, 372],
            [390, 376],
            [370, 398],
            [340, 376],
            [250, 364],
            [204, 384],
            [192, 362],
            [246, 320],
            [300, 252],
            [340, 200],
            [334, 152],
            [356, 140],
            [390, 158],
          ]),
          "#8c4a24",
        ),
        fill(
          shape([
            [300, 250],
            [348, 196],
            [420, 172],
            [470, 210],
            [490, 280],
            [450, 340],
            [350, 352],
            [262, 340],
          ]),
          "#f8ecd0",
        ) + spray(400, 300, 110, 60, "#d8a878", 0.6),
      ) +
        pegs
          .map(([x, y]) =>
            limb(
              [
                [x - 6, y - 18, 11],
                [x + 6, y + 14, 8],
              ],
              "#17100c",
            ),
          )
          .join("") +
        woman.paint +
        limb(
          [
            [280, 214, 17],
            [322, 252, 18],
            [348, 276, 17],
          ],
          HIDE,
        ) +
        fill("M322 292 368 246 398 298 356 330Z", "#5c4230"),
    ) +
    fineLines(
      woman.lines +
        fur(4, 26, 500, 210, 60, 60, 8, 10, 4, ["#3a180e", "#c87a40"]) +
        fur(6, 26, 470, 350, 60, 30, 8, 10, 4, ["#3a180e", "#c87a40"]) +
        fur(7, 20, 420, 120, 70, 40, 6, 12, 4, ["#3a180e", "#c87a40"]) +
        stroke("M396 250C420 240 440 240 456 250M400 280C424 270 446 272 462 282", 5, "#c89060") +
        fur(9, 16, 380, 300, 40, 30, 14, -12, 5, ["#3a180e", "#8c4a24"]) +
        stroke("M46 80 62 60M80 96 102 82M34 120H12", 6, "#8c2a17"),
    )
  );
};

export const TECHS = {
  "Smoking Leather": { seed: 181, draw: smokedCone },
  "Greasing Leather": { seed: 182, draw: handsOnSkin },
  "Scraping Skins": { seed: 183, draw: scraperOnHide },
};
