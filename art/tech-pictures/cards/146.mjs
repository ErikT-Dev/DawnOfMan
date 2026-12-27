import { grazer } from "../flock.mjs";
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
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb } from "../shapes.mjs";

const wheelWithWedge = () => {
  const hole = (x, y, r) =>
    shaded(oval(x, y, r, r * 0.84, HIDE), spray(x + r * 0.4, y + r * 0.5, r, r * 0.6, CLAY, 1));
  return (
    spray(290, 180, 330, 200, "#f6dc9a", 0.6) +
    hand(560, 48, 0.5, 10, BLOOD) +
    farHerd([["stag", 474, 60, 0.26, -1]]) +
    pigment(
      patch("M-10 336C150 326 440 328 610 338V420H-10Z", SOOT, spray(300, 342, 300, 16, HIDE, 1)) +
        patch(
          "M36 204V312C60 386 400 392 440 312V204Z",
          BLOOD,
          spray(130, 290, 100, 50, RUST, 1) + spray(330, 370, 160, 50, SOOT, 0.9),
        ) +
        patch(
          "M36 204C36 60 440 60 440 204 440 224 330 262 238 262S36 250 36 204Z",
          CREAM,
          spray(170, 130, 160, 60, CHALK, 1) + spray(380, 220, 120, 50, CLAY, 0.7),
        ) +
        patch("M238 172 452 208V336L238 372Z", BRIGHT) +
        patch(
          "M238 172 238 372C180 372 100 360 60 334L60 250Z",
          BRIGHT,
          spray(150, 270, 80, 60, STRAW, 1),
        ) +
        patch(
          "M238 172 452 206V330L238 372Z",
          STRAW,
          spray(290, 220, 70, 50, CHALK, 1) + spray(420, 330, 80, 50, CLAY, 0.8),
        ) +
        hole(286, 230, 20) +
        hole(348, 268, 24) +
        hole(282, 322, 17) +
        hole(412, 238, 14) +
        hole(400, 306, 15) +
        hole(336, 214, 10) +
        hole(110, 294, 15) +
        hole(176, 266, 18) +
        hole(176, 336, 14) +
        patch("M474 356 566 292 590 356Z", STRAW, spray(530, 320, 40, 24, CHALK, 1)) +
        patch("M470 354H594V384H480Z", BRIGHT, spray(520, 360, 40, 16, STRAW, 0.9)) +
        hole(550, 334, 9) +
        limb(
          [
            [58, 116, 9],
            [24, 112, 7],
            [16, 76, 5],
            [36, 58, 4],
          ],
          HIDE,
        ) +
        bulk(
          [
            [
              [72, 98, 52],
              [106, 90, 54],
              [142, 98, 36],
            ],
            [
              [142, 98, 34],
              [178, 110, 12],
            ],
          ],
          "#6d6157",
          { light: CHALK, shade: SOOT },
        ) +
        shaded(oval(130, 64, 19, 19, "#8d8073"), spray(130, 66, 14, 14, CLAY, 1)),
    ) +
    fineLines(
      oval(152, 94, 5, 5, COAL) +
        strokes(
          [
            [180, 118, 20, 5],
            [240, 128, 22, 0],
            [310, 130, 20, -4],
            [140, 156, 18, 8],
            [360, 156, 22, -2],
          ],
          5,
          CLAY,
        ) +
        dots(
          [
            [470, 398],
            [500, 402],
            [560, 400],
            [456, 380],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const spoonOverTheCup = () => {
  const berry = (x, y, colour, light) =>
    shaded(oval(x, y, 22, 21, colour), spray(x - 7, y - 8, 17, 15, light, 1));
  return (
    spray(300, 210, 300, 200, "#a4683a", 0.6) +
    hand(548, 214, 0.5, 10, OCHRE) +
    farHerd([["stag", 60, 236, 0.24]], CLAY, 0.6) +
    pigment(
      patch("M-10 366C150 356 440 358 610 368V420H-10Z", HIDE) +
        limb(
          [
            [84, -10, 7],
            [84, 60, 7],
          ],
          STRAW,
        ) +
        patch(
          "M62 54H106C100 76 142 96 134 140 126 176 42 176 34 140 26 96 68 76 62 54Z",
          CLAY,
          spray(66, 100, 30, 40, STRAW, 1) + spray(110, 160, 40, 30, SOOT, 0.8),
        ) +
        limb(
          [
            [62, 56, 11],
            [106, 56, 11],
          ],
          BLOOD,
        ) +
        shaded(
          limb(
            [
              [330, 118, 25],
              [470, 66, 25],
              [620, 14, 28],
            ],
            OCHRE,
          ),
          spray(480, 56, 130, 12, CHALK, 0.9),
        ) +
        patch(
          "M190 126C190 96 240 78 290 82 340 86 360 106 352 134 340 168 214 172 190 126Z",
          OCHRE,
          spray(300, 160, 70, 20, HIDE, 1),
        ) +
        patch(
          "M126 246H474C470 320 420 380 372 388H228C180 380 130 320 126 246Z",
          BLOOD,
          spray(210, 270, 100, 60, RUST, 1) + spray(400, 370, 120, 60, SOOT, 0.9),
        ) +
        oval(300, 248, 174, 34, SOOT) +
        patch(
          "M146 246C170 222 230 214 254 196 280 176 324 178 346 200 370 216 430 222 454 246 430 272 170 272 146 246Z",
          CREAM,
          spray(260, 214, 100, 26, CHALK, 1) + spray(380, 262, 110, 22, CLAY, 0.7),
        ) +
        patch(
          "M202 116C200 86 228 82 238 62 250 38 280 34 288 14 306 40 318 50 324 72 346 80 352 106 340 126 324 150 306 142 300 158 296 178 306 188 302 214H284C288 186 276 176 270 156 250 146 208 148 202 116Z",
          CREAM,
          spray(252, 78, 50, 50, CHALK, 1) + spray(330, 130, 40, 40, CLAY, 0.7),
        ) +
        berry(44, 370, RED_OCHRE, RUST) +
        berry(88, 382, COAL, HIDE) +
        berry(530, 372, COAL, HIDE) +
        berry(572, 384, RED_OCHRE, RUST) +
        berry(394, 238, RED_OCHRE, RUST),
    ) +
    fineLines(
      stroke(
        "M154 304 180 324 206 304 232 324 258 304 284 324 310 304 336 324 362 304 388 324 414 304 440 322",
        7,
        OCHRE,
      ) +
        dots(
          [
            [190, 350],
            [230, 356],
            [270, 360],
            [310, 360],
            [350, 356],
            [394, 348],
          ],
          5.5,
          CREAM,
        ) +
        stroke("M236 108Q262 122 292 108M250 82Q270 92 296 80M206 244Q240 232 270 244", 4.6, CLAY) +
        strokes(
          [
            [62, 112, 14, 6],
            [92, 124, 16, 4],
            [60, 140, 16, 4],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const churnButterMilk = () => {
  const girl = inPose("standing", {
    at: [196, 244],
    size: 0.92,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [36, -88],
        [72, -100],
      ],
      [
        [42, -60],
        [78, -76],
      ],
    ],
  });
  return (
    spray(330, 200, 300, 180, "#c2562f", 0.7) +
    hand(44, 48, 0.5, -10, OCHRE) +
    farHerd([["stag", 280, 52, 0.24]], CLAY, 0.6) +
    pigment(
      patch("M-10 366C150 356 440 358 610 368V420H-10Z", SOOT) +
        limb(
          [
            [110, 120, 13],
            [106, 240, 13],
          ],
          STRAW,
        ) +
        shaded(oval(110, 114, 14, 12, STRAW)) +
        patch(
          "M74 226H142L160 384H54Z",
          OCHRE,
          spray(88, 280, 30, 90, CHALK, 0.9) + spray(150, 340, 34, 80, HIDE, 0.9),
        ) +
        limb(
          [
            [68, 256, 13],
            [148, 256, 13],
          ],
          HIDE,
        ) +
        limb(
          [
            [58, 352, 14],
            [156, 352, 14],
          ],
          HIDE,
        ) +
        limb(
          [
            [72, 226, 13],
            [144, 226, 13],
          ],
          CLAY,
        ) +
        girl.paint +
        patch("M290 214C380 200 520 204 610 198V380H290Z", EARTH) +
        grazer(362, 154, 0.9, 1, CREAM, {
          light: CHALK,
          shade: CLAY,
          far: CLAY,
          spot: HIDE,
          horns: SOOT,
        }) +
        patch("M286 354H452C440 386 300 386 286 354Z", CREAM) +
        patch(
          "M300 352C288 300 310 262 340 250 356 232 396 234 408 254 440 270 450 312 440 352Z",
          BRIGHT,
          spray(346, 280, 60, 40, CHALK, 1) + spray(420, 346, 60, 40, HIDE, 0.8),
        ) +
        patch("M424 282 470 316 462 354H430Z", STRAW) +
        patch(
          "M486 150H548L544 190C584 214 594 330 562 384H474C444 330 454 214 494 190Z",
          CREAM,
          spray(490, 250, 34, 100, CHALK, 1) + spray(572, 310, 36, 90, CLAY, 0.9),
        ) +
        patch("M486 150 464 142 476 172 494 182Z", CREAM) +
        limb(
          [
            [552, 170, 13],
            [598, 190, 13],
            [600, 250, 13],
            [582, 274, 12],
          ],
          BONE,
        ) +
        limb(
          [
            [480, 252, 13],
            [566, 252, 13],
          ],
          BLOOD,
        ),
    ) +
    fineLines(
      girl.lines +
        strokes(
          [
            [336, 286, 24, -10],
            [372, 300, 26, -8],
            [340, 322, 28, -8],
            [392, 268, 18, 6],
          ],
          5,
          HIDE,
        ) +
        stroke("M470 288 484 302 498 288 512 302 526 288 540 302 554 288 568 302", 6, BLOOD) +
        dots(
          [
            [486, 334],
            [510, 340],
            [534, 340],
            [556, 334],
          ],
          5,
          BLOOD,
        ) +
        strokes(
          [
            [84, 280, -4, 60],
            [106, 282, 0, 58],
            [128, 280, 4, 60],
          ],
          4.6,
          HIDE,
        ) +
        dots(
          [
            [30, 396],
            [240, 392],
            [470, 400],
            [580, 398],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Cheese: { seed: 435, draw: wheelWithWedge },
  Yogurt: { seed: 436, draw: spoonOverTheCup },
  "Dairy Products": { seed: 437, draw: churnButterMilk },
};
