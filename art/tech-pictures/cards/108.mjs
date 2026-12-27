import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
  BRIGHT,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, fist, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const sweetsOnBoard = () => {
  const plait = Array.from({ length: 10 }, (unused, k) => {
    const [x, y, slope] = [76 + k * 25, k % 2 === 0 ? 84 : 118, k % 2 === 0 ? 1 : -1];
    return (
      limb(
        [
          [x - 26, y - slope * 18, 20],
          [x, y, 46],
          [x + 26, y + slope * 18, 20],
        ],
        EARTH,
      ) +
      bulk(
        [
          [
            [x - 25, y - slope * 17, 12],
            [x, y, 36],
            [x + 25, y + slope * 17, 12],
          ],
        ],
        k % 2 === 0 ? OCHRE : BRIGHT,
        { light: STRAW, shade: HIDE },
      )
    );
  }).join("");
  const swirl = Array.from({ length: 40 }, (unused, k) => [
    452 + (8 + k * 1.9) * Math.cos(k * 0.45),
    124 + (8 + k * 1.9) * Math.sin(k * 0.45),
    11,
  ]);
  const bee = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      oval(-4, -12, 9, 13, CHALK, 'transform="rotate(-30 -4 -12)"') +
        oval(8, -12, 8, 12, CREAM, 'transform="rotate(24 8 -12)"') +
        oval(0, 4, 17, 11, BRIGHT) +
        strokes(
          [
            [-6, -5, 0, 18],
            [2, -6, 0, 20],
            [10, -4, 0, 16],
          ],
          4,
          COAL,
        ),
    );
  const child = fist({
    at: [506, 346],
    size: 0.66,
    turn: 18,
    flip: -1,
    skin: RUST,
    light: STRAW,
    elbow: [-230, 40],
  });
  return (
    spray(300, 200, 330, 220, "#fbecc0", 0.5) +
    pigment(
      patch(
        "M34 26C200 14 420 18 570 30 580 140 578 280 568 382 400 394 180 394 32 384 22 260 24 140 34 26Z",
        SOOT,
        spray(200, 60, 280, 70, EARTH, 1) + spray(420, 370, 260, 60, HIDE, 0.8),
      ) +
        plait +
        shaded(
          oval(452, 124, 90, 86, OCHRE),
          spray(424, 90, 80, 60, STRAW, 1) + spray(470, 206, 90, 40, HIDE, 0.9),
        ) +
        limb(swirl, HIDE) +
        child.paint +
        patch(
          "M88 344C84 260 150 206 236 206S392 260 388 344C290 360 180 360 88 344Z",
          BRIGHT,
          spray(200, 236, 130, 60, STRAW, 1) + spray(240, 366, 180, 50, HIDE, 0.9),
        ) +
        Array.from({ length: 13 }, (unused, k) =>
          shaded(
            oval(92 + k * 24.5, 346 + Math.sin((k * Math.PI) / 12) * 10, 17, 15, OCHRE),
            spray(86 + k * 24.5, 340 + Math.sin((k * Math.PI) / 12) * 10, 14, 10, CHALK, 0.8),
          ),
        ).join("") +
        [
          [214, 238],
          [250, 232],
          [234, 256],
        ]
          .map(([x, y]) => shaded(oval(x, y, 16, 14, BLOOD), spray(x - 5, y - 5, 10, 8, RUST, 1)))
          .join("") +
        bee(352, 176, 14) +
        bee(420, 262, -18) +
        bee(54, 208, 20),
    ) +
    fineLines(
      child.lines +
        stroke(
          "M158 268Q160 296 150 318M196 280Q198 304 192 326M276 280Q276 304 282 326M314 268Q314 296 324 318",
          7,
          EARTH,
        ) +
        dots(
          [
            [76, 170],
            [120, 180],
            [170, 172],
            [330, 60],
            [350, 90],
            [500, 236],
            [540, 230],
            [80, 370],
            [420, 320],
            [300, 180],
          ],
          4,
          OCHRE,
        ) +
        dots(
          [
            [374, 158],
            [392, 146],
            [408, 150],
            [402, 284],
            [394, 306],
          ],
          3,
          CREAM,
        ),
    )
  );
};

const tornLoaf = () => {
  const slash = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      patch("M-9-62C6-40 10 30 0 66-14 34-18-30-9-62Z", CREAM, spray(-4, 0, 14, 60, CHALK, 1)),
    );
  return (
    spray(280, 200, 310, 210, "#c2662f", 0.7) +
    softly(
      [
        [
          [190, 74, 8],
          [204, 40, 16],
          [186, 4, 20],
        ],
        [
          [290, 62, 8],
          [306, 30, 16],
          [288, -6, 20],
        ],
        [
          [386, 76, 8],
          [400, 40, 16],
          [384, 4, 20],
        ],
      ],
      CREAM,
      6,
    ) +
    hand(48, 60, 0.54, -10, OCHRE) +
    farHerd([["stag", 540, 70, 0.28, -1]], CLAY, 0.6) +
    pigment(
      patch("M-10 380C150 372 440 374 610 382V420H-10Z", SOOT) +
        bulk(
          [
            [
              [90, 334, 46],
              [290, 342, 54],
              [470, 336, 48],
            ],
            [
              [470, 336, 40],
              [540, 344, 32],
              [620, 354, 30],
            ],
          ],
          CLAY,
          { light: STRAW, shade: HIDE },
        ) +
        patch(
          "M66 316C56 200 150 88 290 88S500 190 492 312C400 344 160 346 66 316Z",
          BRIGHT,
          spray(230, 130, 190, 90, STRAW, 0.95) +
            spray(290, 350, 270, 70, HIDE, 1) +
            spray(480, 270, 80, 110, HIDE, 0.8),
        ) +
        patch(
          "M402 330C392 292 414 270 402 240 424 226 420 196 446 184 478 214 494 260 492 312 470 322 436 328 402 330Z",
          CREAM,
          spray(440, 260, 40, 60, CHALK, 1),
        ) +
        slash(156, 212, 26) +
        slash(230, 180, 16) +
        slash(306, 176, 6) +
        slash(374, 196, -6) +
        patch(
          "M36 392C30 350 60 324 100 330 134 336 146 366 138 392Z",
          BRIGHT,
          spray(70, 334, 50, 24, STRAW, 1),
        ) +
        patch(
          "M56 392C54 366 74 348 100 352 120 358 126 376 122 392Z",
          CREAM,
          spray(90, 366, 30, 20, CHALK, 1),
        ),
    ) +
    fineLines(
      dots(
        [
          [424, 262],
          [444, 226],
          [452, 262],
          [432, 298],
          [462, 296],
          [470, 270],
          [456, 312],
          [84, 372],
          [104, 380],
          [72, 384],
        ],
        4.6,
        CLAY,
      ) +
        dots(
          [
            [116, 264],
            [198, 284],
            [270, 286],
            [340, 288],
            [130, 300],
            [230, 114],
            [300, 104],
            [366, 130],
            [180, 132],
          ],
          4.4,
          HIDE,
        ) +
        dots(
          [
            [170, 380],
            [196, 390],
            [236, 384],
            [164, 396],
            [520, 310],
            [536, 318],
            [508, 322],
          ],
          5,
          CREAM,
        ) +
        stroke("M500 340 600 350", 4, HIDE),
    )
  );
};

const womanAtSaddleStone = () => {
  const miller = inPose("kneeling", {
    at: [160, 280],
    size: 1.3,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "bun",
    chest: [52, -60],
    head: [94, -108],
    arms: [
      [
        [96, -20],
        [148, 18],
      ],
      [
        [84, -8],
        [138, 26],
      ],
    ],
  });
  const quern =
    "M236 314C250 356 300 384 380 386 470 386 548 352 566 268 540 262 516 268 498 286 450 330 330 338 236 314Z";
  return (
    spray(360, 220, 280, 190, "#f0c080", 0.6) +
    hand(46, 50, 0.54, -10, BLOOD) +
    farHerd([
      ["stag", 330, 60, 0.26],
      ["stag", 384, 72, 0.2],
    ]) +
    pigment(
      patch(
        "M-10 372C140 362 420 366 610 374V420H-10Z",
        BLOOD,
        spray(300, 370, 330, 20, RUST, 0.7),
      ) +
        shaded(oval(508, 124, 68, 66, HIDE), spray(486, 96, 60, 40, CLAY, 1)) +
        oval(508, 124, 51, 49, CREAM) +
        patch(
          quern,
          "#8d8073",
          spray(420, 310, 180, 34, CHALK, 0.9) + spray(400, 396, 200, 44, SOOT, 0.9),
        ) +
        patch(
          "M330 336C420 334 480 312 514 272 540 262 556 270 552 280 520 330 430 350 330 336Z",
          CHALK,
        ) +
        patch(
          "M456 402C470 366 510 344 540 350 572 356 596 380 604 402Z",
          CREAM,
          spray(530, 356, 60, 24, CHALK, 1),
        ) +
        miller.paint +
        shaded(oval(330, 312, 58, 21, "#6d6157"), spray(316, 300, 50, 14, CHALK, 0.8)) +
        limbs(
          [
            [
              [276, 302, 22],
              [306, 300, 20],
              [324, 308, 15],
            ],
            [
              [284, 316, 21],
              [318, 314, 19],
              [338, 320, 14],
            ],
          ],
          COAL,
        ) +
        patch(
          "M16 320C10 350 12 382 22 396H86C96 380 98 350 90 320Z",
          CREAM,
          spray(40, 340, 40, 40, CHALK, 1) + spray(56, 400, 60, 24, CLAY, 0.9),
        ) +
        oval(53, 318, 38, 13, BRIGHT) +
        limb(
          [
            [18, 338, 9],
            [90, 338, 9],
          ],
          BLOOD,
        ),
    ) +
    fineLines(
      miller.lines +
        stroke(
          "M476 90 474 158M492 80V168M508 76V172M524 80V168M540 90 542 158M464 108H552M460 124H556M464 140H552",
          3.4,
          CLAY,
        ) +
        dots(
          [
            [392, 292],
            [412, 274],
            [436, 284],
            [450, 258],
            [470, 268],
            [486, 246],
            [424, 250],
            [508, 230],
            [470, 226],
            [530, 244],
            [496, 212],
            [386, 266],
          ],
          5.4,
          CHALK,
        ) +
        dots(
          [
            [40, 316],
            [54, 320],
            [68, 316],
          ],
          3.4,
          HIDE,
        ) +
        dots(
          [
            [300, 368],
            [360, 374],
            [440, 370],
          ],
          4,
          CREAM,
        ),
    )
  );
};

export const TECHS = {
  Pastry: { seed: 319, draw: sweetsOnBoard },
  Bread: { seed: 320, draw: tornLoaf },
  Flour: { seed: 321, draw: womanAtSaddleStone },
};
