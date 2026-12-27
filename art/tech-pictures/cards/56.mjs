import { ground, stagAt } from "../background.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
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
import { around, limb, limbs, placed } from "../shapes.mjs";

const paintedDrum = () => {
  const beater = fist({
    at: [496, 300],
    size: 0.86,
    turn: -56,
    flip: -1,
    skin: COAL,
    light: EARTH,
    shade: COAL,
    elbow: [-230, 90],
  });
  return (
    spray(260, 200, 330, 220, "#c2662f", 0.6) +
    hand(52, 344, 0.58, -10, STRAW) +
    farHerd(
      [
        ["bison", 540, 70, 0.5, -1],
        ["bison", 564, 120, 0.36, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      shaded(
        oval(256, 206, 204, 190, HIDE),
        spray(180, 60, 160, 80, OCHRE, 0.9) + spray(300, 390, 190, 60, COAL, 0.85),
      ) +
        shaded(
          oval(256, 206, 172, 158, CREAM),
          spray(220, 130, 130, 90, CHALK, 0.9) + spray(320, 350, 170, 80, CLAY, 0.8),
        ) +
        oval(300, 116, 32, 30, RED_OCHRE) +
        limbs(
          around(12, 300, 116, 44, 42).map(([x, y]) => [
            [x, y, 9],
            [300 + (x - 300) * 1.42, 116 + (y - 116) * 1.42, 5],
          ]),
          RED_OCHRE,
        ) +
        stagAt(224, 256, 0.62, COAL, 1) +
        limb(
          [
            [116, 318, 9],
            [256, 330, 10],
            [396, 318, 9],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [540, 330, 16],
            [480, 256, 16],
            [408, 168, 16],
          ],
          OCHRE,
        ) +
        shaded(oval(396, 152, 36, 33, BLOOD), spray(386, 138, 26, 22, RUST, 0.95)) +
        beater.paint,
    ) +
    fineLines(
      beater.lines +
        dots(around(22, 256, 206, 188, 174), 5.4, STRAW) +
        stroke(
          "M466 84C482 112 488 140 488 168M494 66C514 100 522 136 520 176M34 120C22 160 20 210 30 256M14 90C-2 150-4 220 8 280",
          7,
          STRAW,
        ) +
        dots(
          [
            [126, 180],
            [140, 160],
            [126, 200],
            [384, 230],
            [372, 252],
            [388, 272],
          ],
          6,
          RED_OCHRE,
        ),
    )
  );
};

const logSticksClappers = () => {
  const left = fist({
    at: [150, 88],
    size: 0.7,
    turn: 72,
    skin: COAL,
    light: EARTH,
    shade: COAL,
    elbow: [-200, -30],
  });
  const right = fist({
    at: [352, 88],
    size: 0.7,
    turn: 108,
    flip: 1,
    skin: COAL,
    light: EARTH,
    shade: COAL,
    elbow: [-200, 30],
  });
  const clapper = (x, turn, look) =>
    placed(
      x,
      330,
      1,
      turn,
      bulk(
        [
          [
            [0, 0, 26],
            [4, -90, 44],
            [0, -190, 58],
          ],
        ],
        BONE,
        { light: CHALK, shade: HIDE },
      ) +
        limbs(
          [
            [
              [-20, -96, 8],
              [24, -96, 8],
            ],
            [
              [-24, -132, 8],
              [26, -132, 8],
            ],
            [
              [-26, -166, 8],
              [26, -166, 8],
            ],
          ],
          RED_OCHRE,
        ),
      look,
    );
  return (
    spray(280, 220, 320, 190, "#e8b880", 0.6) +
    hand(48, 56, 0.56, -10, BLOOD) +
    farHerd([
      ["stag", 540, 52, 0.26, -1],
      ["stag", 484, 44, 0.2, -1],
    ]) +
    pigment(
      ground(398, EARTH) +
        limbs(
          [
            [
              [96, 350, 30],
              [70, 402, 24],
            ],
            [
              [372, 350, 30],
              [396, 402, 24],
            ],
          ],
          COAL,
        ) +
        patch(
          "M44 218C160 204 320 206 422 216V362C320 374 160 374 44 362 26 320 26 260 44 218Z",
          SOOT,
          spray(230, 214, 230, 36, CLAY, 0.85) + spray(230, 380, 230, 40, COAL, 0.95),
        ) +
        shaded(oval(422, 289, 36, 73, OCHRE), spray(440, 320, 30, 60, HIDE, 0.8)) +
        oval(424, 290, 20, 48, COAL) +
        fill(
          "M92 250H200V268H92ZM252 250H356V268H252ZM92 304H200V322H92ZM252 304H356V322H252ZM214 254H238V318H214Z",
          COAL,
        ) +
        limbs(
          [
            [
              [60, 58, 15],
              [150, 92, 16],
              [230, 236, 13],
            ],
            [
              [440, 58, 15],
              [352, 92, 16],
              [276, 236, 13],
            ],
          ],
          STRAW,
        ) +
        left.paint +
        right.paint +
        clapper(514, -11, 1) +
        clapper(530, 13, -1) +
        limbs(
          [
            [
              [510, 326, 9],
              [522, 352, 9],
              [534, 326, 9],
            ],
          ],
          RED_OCHRE,
        ),
    ) +
    fineLines(
      left.lines +
        right.lines +
        stroke(
          "M58 342 84 330 110 342 136 330 162 342 188 330 214 342 240 330 266 342 292 330 318 342 344 330 370 342",
          6,
          CREAM,
        ) +
        stroke(
          "M196 192 174 174M218 182 210 156M288 182 296 156M312 192 334 174M250 188V160",
          7,
          CHALK,
        ) +
        stroke("M522 128V96M494 128 480 100M550 128 566 100", 6, RED_OCHRE) +
        dots(
          [
            [484, 384],
            [510, 378],
            [536, 384],
            [562, 378],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const stampingFeet = () => {
  const foot = (x, y, flip, colour) => ({
    sole: placed(
      x,
      y,
      1.08,
      84,
      fill(
        "M-12 70C-32 62-30 34-20 10-32-12-40-32-26-48-6-60 24-56 34-38 40-20 26-4 20 16 24 44 18 76-12 70Z",
        colour,
      ),
      flip,
    ),
    toes: placed(
      x,
      y,
      1.08,
      84,
      [
        [-28, -70, 13],
        [-3, -78, 10],
        [18, -76, 9],
        [36, -66, 8],
        [50, -52, 7],
      ]
        .map(([toeX, toeY, r]) => oval(toeX, toeY, r, r * 1.25, colour))
        .join(""),
      flip,
    ),
  });
  const steps = [
    [96, 286, 1],
    [194, 122, -1],
    [292, 286, 1],
    [390, 122, -1],
    [488, 286, 1],
  ].map(([x, y, side]) => ({ x, y, side, ...foot(x, y, side, side === 1 ? "#8c2a17" : COAL) }));
  const beats = Array.from({ length: 11 }, (unused, k) => [40 + k * 52, k % 2 ? 7 : 15]);
  return (
    spray(300, 200, 330, 200, "#f0c088", 0.75) +
    pigment(
      steps.map(({ sole }) => sole).join("") +
        beats
          .map(([x, r]) => oval(x, 384, r, r * 0.9, "#c8781c") + oval(x, 26, r, r * 0.9, "#c8781c"))
          .join(""),
    ) +
    fineLines(steps.map(({ toes }) => toes).join(""))
  );
};

export const TECHS = {
  "Shaman Drum": { seed: 163, draw: paintedDrum },
  Percussions: { seed: 164, draw: logSticksClappers },
  Rhythm: { seed: 165, draw: stampingFeet },
};
