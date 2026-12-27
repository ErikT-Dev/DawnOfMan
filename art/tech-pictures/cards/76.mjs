import { stagAt } from "../background.mjs";
import {
  dots,
  faded,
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
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RED_OCHRE,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, fist, patch } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const pickInTheCliff = () => {
  const cliff =
    "M610-10H452C430 30 448 70 430 110 446 150 420 180 454 212 430 250 452 290 424 330 444 370 420 390 430 420H610Z";
  return (
    spray(230, 220, 300, 200, "#c2662f", 0.6) +
    hand(56, 60, 0.6, -10, STRAW) +
    farHerd(
      [
        ["stag", 90, 170, 0.28],
        ["stag", 150, 150, 0.2],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      patch(
        cliff,
        STRAW,
        spray(600, 200, 90, 220, HIDE, 0.8) + spray(470, 80, 50, 90, CREAM, 0.8),
      ) +
        bulk(
          [
            [
              [76, 398, 34],
              [190, 270, 32],
              [310, 130, 32],
            ],
          ],
          CLAY,
          { light: STRAW, shade: EARTH },
        ) +
        patch(
          "M182 22C240 24 330 70 390 124 430 160 456 190 470 222 420 220 350 200 296 164 240 126 200 80 182 22Z",
          "#8a7c6e",
          spray(280, 70, 110, 40, CHALK, 0.9) + spray(330, 190, 120, 34, SOOT, 0.9),
        ) +
        [
          [372, 270, 32, 24, 12],
          [330, 336, 26, 20, -14],
          [398, 372, 30, 20, 8],
          [290, 390, 22, 14, 0],
          [360, 218, 14, 11, 20],
        ]
          .map(([x, y, rx, ry, turn]) =>
            placed(
              x,
              y,
              1,
              turn,
              patch(
                `M${-rx} ${ry * 0.4}L${-rx * 0.5} ${-ry}L${rx * 0.6} ${-ry * 0.8}L${rx} ${ry * 0.3}L${rx * 0.2} ${ry}Z`,
                STRAW,
                spray(rx * 0.4, ry, rx, ry, HIDE, 0.8),
              ),
            ),
          )
          .join(""),
    ) +
    fineLines(
      stroke("M268 96 344 168M326 84 290 184", 13, BLOOD) +
        strokes(
          [
            [92, 368, 26, 20],
            [104, 354, 26, 20],
            [116, 340, 26, 20],
          ],
          7,
          CREAM,
        ) +
        stroke(
          "M470 222 506 196 524 150 566 126M506 196 552 204 586 190M470 222 500 262 494 310 530 352M500 262 548 280 580 268",
          8,
          SOOT,
        ) +
        strokes(
          [
            [214, 50, 30, 16],
            [360, 128, 22, 20],
            [230, 82, 14, 18],
          ],
          5,
          CREAM,
        ) +
        strokes(
          [
            [404, 226, -18, 12],
            [416, 244, -12, 20],
            [396, 206, -22, 2],
          ],
          7,
          CREAM,
        ) +
        strokes(
          [
            [180, 296, 12, -14],
            [216, 254, 12, -14],
            [136, 344, 12, -14],
          ],
          4,
          EARTH,
        ),
    )
  );
};

const oneTinePick = () => {
  const beam = [
    [78, 380, 40],
    [176, 262, 42],
    [248, 130, 48],
    [280, 66, 58],
  ];
  const tine = [
    [270, 92, 44],
    [372, 100, 40],
    [462, 180, 30],
    [512, 296, 11],
  ];
  const chunks = [
    [352, 382, 44, 26],
    [430, 370, 46, 32],
    [512, 366, 48, 34],
    [578, 378, 40, 28],
    [470, 340, 34, 22],
    [556, 338, 32, 22],
  ];
  return (
    spray(280, 220, 300, 200, "#c8a078", 0.6) +
    faded(stagAt(100, 150, 0.44, HIDE), 0.75) +
    hand(550, 60, 0.6, 10, BLOOD) +
    farHerd([["bison", 420, 54, 0.4, -1]]) +
    pigment(
      patch(
        "M270 420C300 370 400 330 470 312 540 302 590 312 612 322V420Z",
        SOOT,
        spray(440, 330, 160, 30, HIDE, 0.8),
      ) +
        limbs(
          [
            [
              [206, 208, 28],
              [166, 192, 21],
            ],
            [
              [132, 318, 26],
              [172, 340, 20],
            ],
          ],
          EARTH,
        ) +
        shaded(oval(158, 188, 15, 16, CREAM), "") +
        shaded(oval(180, 344, 15, 14, CREAM), "") +
        bulk([beam, tine], HIDE, { light: CLAY, shade: SOOT }) +
        limb(
          [
            [430, 146, 32],
            [462, 180, 30],
            [494, 246, 21],
            [512, 298, 10],
          ],
          CREAM,
        ) +
        shaded(oval(284, 48, 50, 24, STRAW), spray(300, 56, 30, 14, HIDE, 0.8)) +
        chunks
          .map(([x, y, rx, ry], k) =>
            placed(
              x,
              y,
              1,
              k * 11 - 20,
              patch(
                `M${-rx} ${ry * 0.3}L${-rx * 0.6} ${-ry * 0.8}L${rx * 0.3} ${-ry}L${rx} ${-ry * 0.1}L${rx * 0.6} ${ry}L${-rx * 0.5} ${ry * 0.9}Z`,
                CHALK,
                spray(rx * 0.3, ry, rx, ry * 0.9, CLAY, 0.8),
              ),
            ),
          )
          .join(""),
    ) +
    fineLines(
      stroke(
        "M92 372C150 300 210 230 256 120M106 380C170 306 222 236 268 140M296 96C356 100 400 124 436 160",
        5,
        SOOT,
      ) +
        dots(
          [
            [240, 74],
            [252, 90],
            [272, 98],
            [298, 98],
            [322, 90],
            [330, 72],
          ],
          8,
          EARTH,
        ) +
        strokes(
          [
            [112, 330, 26, 22],
            [124, 316, 26, 22],
            [136, 302, 26, 22],
          ],
          7,
          CREAM,
        ) +
        strokes(
          [
            [470, 300, -16, -14],
            [488, 278, -10, -18],
            [540, 296, 16, -14],
            [534, 274, 10, -18],
          ],
          8,
          BLOOD,
        ) +
        dots(
          [
            [330, 346],
            [310, 380],
            [400, 336],
            [592, 300],
          ],
          6,
          CHALK,
        ),
    )
  );
};

const stoneOverOre = () => {
  const arms = [
    fist({ at: [192, 150], size: 1.06, turn: 40, skin: COAL, light: HIDE, elbow: [-240, 0] }),
    fist({
      at: [408, 150],
      size: 1.06,
      turn: -40,
      flip: -1,
      skin: COAL,
      light: HIDE,
      elbow: [-240, 0],
    }),
  ];
  const ore = [
    [126, 288, 30, 20],
    [178, 300, 32, 22],
    [440, 296, 34, 24],
    [494, 286, 28, 20],
    [150, 262, 24, 18],
    [462, 262, 26, 18],
  ];
  return (
    spray(300, 210, 310, 200, "#e8b888", 0.5) +
    hand(50, 220, 0.56, -10, BLOOD) +
    hand(550, 220, 0.56, 10, BLOOD) +
    farHerd([
      ["stag", 270, 32, 0.18],
      ["bison", 336, 36, 0.32, -1],
    ]) +
    pigment(
      patch(
        "M40 296C200 270 400 270 560 296 560 350 520 396 460 402H140C80 396 40 350 40 296Z",
        SOOT,
        spray(300, 288, 260, 24, COAL, 0.95) + spray(180, 370, 160, 30, HIDE, 0.9),
      ) +
        ore
          .map(([x, y, rx, ry], k) =>
            placed(
              x,
              y,
              1,
              k * 23,
              patch(
                `M${-rx} ${ry * 0.2}L${-rx * 0.4} ${-ry}L${rx * 0.7} ${-ry * 0.7}L${rx} ${ry * 0.4}L${rx * 0.1} ${ry}Z`,
                k % 2 ? OCHRE : RED_OCHRE,
                spray(-rx * 0.3, -ry * 0.5, rx * 0.7, ry * 0.7, CREAM, 0.8),
              ),
            ),
          )
          .join("") +
        shaded(
          oval(300, 200, 116, 112, "#a89a88"),
          spray(270, 140, 90, 70, CHALK, 0.95) + spray(330, 300, 130, 60, COAL, 0.85),
        ) +
        arms.map(({ paint }) => paint).join(""),
    ) +
    fineLines(
      arms.map(({ lines }) => lines).join("") +
        dots(
          [
            [280, 180],
            [316, 210],
            [264, 234],
            [336, 168],
            [300, 252],
            [292, 140],
            [350, 236],
            [246, 200],
          ],
          6,
          EARTH,
        ) +
        stroke("M306 100 292 122 308 144", 5, EARTH) +
        dots(
          [
            [88, 238],
            [64, 262],
            [110, 214],
            [206, 262],
            [512, 238],
            [536, 262],
            [490, 214],
            [398, 262],
            [222, 284],
            [378, 284],
          ],
          6,
          CREAM,
        ) +
        stroke(
          "M96 350 122 332 148 356 174 334 200 358 226 336 252 360 278 338 304 360 330 338 356 360 382 336 408 358 434 334 460 356 486 332 510 350",
          7,
          CREAM,
        ),
    )
  );
};

export const TECHS = {
  "Stone Pickaxe": { seed: 223, draw: pickInTheCliff },
  "Antler Pickaxe": { seed: 224, draw: oneTinePick },
  "Crushing Tool": { seed: 225, draw: stoneOverOre },
};
