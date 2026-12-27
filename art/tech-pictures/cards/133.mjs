import { tufts } from "../fur.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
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
import { farHerd, fist, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const toothUnderTheDrill = () => {
  const tooth = (x, y, turn, colour = CREAM) =>
    placed(
      x,
      y,
      1,
      turn,
      patch(
        "M-21-32C-10-38 10-38 21-32 24-8 20 18 14 30 6 36-6 36-14 30-20 18-24-8-21-32Z",
        colour,
        spray(-6, -14, 20, 26, CHALK, 1) + spray(8, 30, 22, 16, CLAY, 0.7),
      ),
    );
  const driller = fist({
    at: [472, 92],
    size: 0.78,
    flip: -1,
    turn: 26,
    skin: COAL,
    light: EARTH,
    shade: COAL,
    elbow: [-230, -30],
  });
  return (
    spray(280, 200, 330, 220, "#a4683a", 0.5) +
    pigment(
      patch(
        "M20-10H560C584 90 574 240 520 320 480 380 420 410 380 430H190C130 400 70 360 44 290 8 200 0 90 20-10Z",
        CLAY,
        spray(200, 80, 190, 120, STRAW, 0.9) + spray(480, 330, 160, 130, HIDE, 0.9),
      ) +
        patch(
          "M226-10C218 26 206 44 212 62 236 80 262 66 286 74 312 66 338 80 360 62 366 44 352 26 346-10Z",
          RUST,
          spray(270, 30, 50, 50, STRAW, 0.8),
        ) +
        limbs(
          [
            [
              [244, 62, 17],
              [262, 66, 15],
            ],
            [
              [312, 66, 15],
              [330, 62, 17],
            ],
          ],
          COAL,
        ) +
        patch(
          "M62 206C110 126 212 102 284 122 356 102 458 126 510 206 470 316 380 366 284 366S100 316 62 206Z",
          BLOOD,
          spray(200, 140, 160, 40, RUST, 1) + spray(284, 350, 160, 30, RUST, 0.9),
        ) +
        patch(
          "M100 208C150 158 226 142 284 154 342 142 420 158 472 208 430 296 360 330 284 330S140 296 100 208Z",
          COAL,
        ) +
        patch(
          "M196 304C206 262 262 262 284 276 306 262 362 262 372 304 340 332 226 332 196 304Z",
          RED_OCHRE,
          spray(260, 282, 60, 20, RUST, 1),
        ) +
        tooth(156, 196, 10) +
        tooth(204, 184, 5) +
        tooth(256, 182, 0) +
        tooth(310, 182, 0) +
        tooth(362, 184, -5) +
        tooth(412, 196, -10) +
        tooth(178, 284, 200) +
        tooth(228, 304, 188) +
        tooth(342, 304, 172) +
        tooth(392, 286, 158, OCHRE) +
        shaded(oval(396, 262, 10, 8, SOOT)) +
        limb(
          [
            [498, 28, 17],
            [400, 252, 11],
          ],
          OCHRE,
        ) +
        limb(
          [
            [438, 40, 13],
            [386, 128, 13],
            [420, 214, 13],
          ],
          HIDE,
        ) +
        driller.paint,
    ) +
    fineLines(
      driller.lines +
        stroke("M438 42 470 96 422 212", 4, CREAM) +
        strokes(
          [
            [376, 236, -14, -10],
            [420, 250, 16, -4],
            [380, 256, -16, 4],
          ],
          5,
          CREAM,
        ) +
        strokes(
          [
            [42, 130, 34, 10],
            [36, 160, 34, 8],
            [516, 270, 28, 10],
            [506, 296, 28, 10],
          ],
          7,
          CREAM,
        ) +
        strokes(tufts(12, 60, 150, 372, 270, 40, 2, 20), 4, SOOT) +
        strokes(tufts(14, 26, 180, 88, 60, 14, -8, 12), 4, SOOT) +
        strokes(tufts(15, 26, 330, 88, 60, 14, 8, 12), 4, SOOT),
    )
  );
};

const arrowOutOfTheThigh = () => {
  const healer = inPose("kneeling", {
    at: [128, 296],
    size: 1.08,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "bun",
    arms: [
      [
        [60, -62],
        [118, -62],
      ],
      [
        [56, -46],
        [112, -44],
      ],
    ],
  });
  const warrior = inPose("sitting", {
    at: [462, 224],
    size: 1.12,
    look: -1,
    skin: RED_OCHRE,
    light: STRAW,
    shade: BLOOD,
    pelt: CREAM,
    hair: "short",
    head: [-6, -132],
    legs: [
      [
        [66, 0],
        [72, 84],
        [98, 96],
      ],
      [
        [52, 8],
        [48, 106],
        [74, 118],
      ],
    ],
    arms: [
      [
        [-36, -40],
        [-62, 6],
      ],
      [
        [-24, -44],
        [-54, 0],
      ],
    ],
  });
  return (
    spray(300, 190, 300, 190, "#f0dcae", 0.5) +
    hand(44, 46, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 560, 60, 0.24, -1],
      ["bison", 270, 50, 0.55],
    ]) +
    pigment(
      patch("M-10 376C150 366 440 368 610 378V420H-10Z", HIDE) +
        patch(
          "M432 254C470 238 560 238 588 256 604 300 600 350 590 384H440C424 340 424 290 432 254Z",
          "#5d5248",
          spray(480, 256, 60, 34, "#a89c8c", 1) + spray(560, 380, 90, 60, COAL, 0.8),
        ) +
        warrior.paint +
        limb(
          [
            [214, 226, 10],
            [394, 250, 10],
          ],
          OCHRE,
        ) +
        patch(
          "M176 206 214 214 226 228 212 238 172 240 186 224Z",
          CREAM,
          spray(190, 214, 20, 10, CHALK, 1),
        ) +
        shaded(oval(392, 252, 26, 21, BLOOD)) +
        limb(
          [
            [390, 266, 10],
            [396, 300, 8],
            [392, 330, 9],
          ],
          BLOOD,
        ) +
        healer.paint +
        patch(
          "M264 334H350C346 366 332 384 306 384S268 366 264 334Z",
          BLOOD,
          spray(288, 346, 34, 24, RUST, 1),
        ) +
        oval(307, 335, 40, 9, CREAM) +
        shaded(oval(378, 384, 24, 13, CREAM), spray(370, 378, 20, 10, CHALK, 1)),
    ) +
    fineLines(
      healer.lines +
        warrior.lines +
        strokes(
          [
            [400, 66, -22, -14],
            [392, 90, -28, -2],
            [402, 42, -12, -20],
          ],
          7,
          RED_OCHRE,
        ) +
        stroke("M274 354 288 364 302 354 316 364 330 354 340 362", 5, OCHRE) +
        stroke("M366 384Q378 376 390 384", 4, CLAY) +
        dots(
          [
            [212, 392],
            [244, 388],
            [30, 392],
            [60, 388],
          ],
          5,
          SOOT,
        ),
    )
  );
};

const openedSkull = () => {
  const scraper = fist({
    at: [482, 286],
    size: 0.8,
    flip: -1,
    turn: 30,
    skin: COAL,
    light: EARTH,
    shade: COAL,
    elbow: [-230, 30],
  });
  const wisp = (points, width) =>
    softly([points.map(([x, y], k) => [x, y, width - k * 5])], CHALK, 8);
  return (
    spray(240, 190, 300, 210, "#c2562f", 0.6) +
    hand(44, 46, 0.5, -10, OCHRE) +
    farHerd([["stag", 70, 330, 0.26]], CLAY, 0.6) +
    pigment(
      patch(
        "M112 184C104 78 206 30 306 44 404 58 446 128 436 204 430 248 400 272 366 284 340 292 322 300 312 316L296 336C300 356 286 372 262 376L164 384C146 382 142 366 148 352L150 336 132 332C124 326 124 316 132 310L120 296C104 290 100 280 108 270L126 240C120 226 112 206 112 184Z",
        CREAM,
        spray(230, 100, 160, 90, CHALK, 1) +
          spray(400, 250, 90, 60, CLAY, 0.8) +
          spray(220, 380, 120, 40, CLAY, 0.8),
      ) +
        shaded(oval(168, 220, 34, 32, COAL), spray(176, 230, 20, 18, EARTH, 0.9)) +
        patch("M112 278C122 262 134 262 142 284 134 294 120 290 112 278Z", COAL) +
        limb(
          [
            [230, 262, 11],
            [282, 248, 14],
            [320, 262, 10],
          ],
          CLAY,
        ) +
        shaded(oval(316, 122, 46, 42, HIDE)) +
        shaded(oval(316, 124, 36, 33, COAL)) +
        patch("M400 250 356 164 426 214 444 262Z", "#8d8073", spray(388, 196, 22, 30, CHALK, 1)) +
        scraper.paint +
        shaded(
          oval(520, 372, 40, 20, CREAM),
          spray(506, 362, 32, 14, CHALK, 1) + spray(534, 386, 36, 12, CLAY, 0.9),
        ),
    ) +
    wisp(
      [
        [318, 118],
        [340, 78],
        [388, 66],
        [420, 30],
        [474, 26],
      ],
      30,
    ) +
    wisp(
      [
        [318, 112],
        [312, 66],
        [340, 34],
        [326, 4],
      ],
      24,
    ) +
    fineLines(
      scraper.lines +
        stroke("M150 334 262 324", 5, SOOT) +
        strokes(
          [
            [166, 318, 0, 30],
            [188, 316, 0, 30],
            [210, 314, 0, 30],
            [232, 312, 0, 30],
            [254, 310, 0, 28],
          ],
          4,
          SOOT,
        ) +
        strokes(
          [
            [262, 96, -12, -8],
            [266, 136, -14, 4],
            [362, 142, 12, 6],
          ],
          5,
          BLOOD,
        ) +
        dots(
          [
            [40, 200],
            [56, 226],
            [38, 252],
            [560, 160],
            [572, 190],
            [470, 390],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Dentistry: { seed: 398, draw: toothUnderTheDrill },
  "Trauma Healing": { seed: 399, draw: arrowOutOfTheThigh },
  Trepanning: { seed: 400, draw: openedSkull },
};
