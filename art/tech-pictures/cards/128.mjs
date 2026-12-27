import { lined, painted } from "../figures.mjs";
import { camel } from "../flock.mjs";
import {
  H,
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
import { farHerd, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, within } from "../shapes.mjs";

const threeRoadsToTown = () => {
  const porter = (x, y, size, pelt) =>
    inPose("standing", {
      at: [x, y],
      size,
      skin: COAL,
      light: HIDE,
      pelt,
      hair: "short",
      arms: [
        [
          [20, -110],
          [10, -170],
        ],
        [
          [34, -110],
          [26, -172],
        ],
      ],
    });
  const porters = [
    porter(66, 212, 0.4, CREAM),
    porter(150, 208, 0.38, OCHRE),
    porter(230, 206, 0.35, CREAM),
  ];
  const pack = (x, y, r, colour) =>
    shaded(oval(x, y, r, r * 0.7, colour), spray(x - 5, y - 6, r, r * 0.6, CHALK, 0.9));
  const house = (x, y, w, h) =>
    patch(
      `M${x} ${y}H${x + w}V${y + h}H${x}Z`,
      CREAM,
      spray(x + w * 0.3, y + 10, w * 0.6, h * 0.6, CHALK, 1) +
        spray(x + w, y + h, w * 0.5, h * 0.6, CLAY, 0.8),
    );
  return (
    spray(450, 200, 200, 190, "#f0dcae", 0.5) +
    farHerd([["stag", 300, 30, 0.2]]) +
    hand(36, 40, 0.4, -10, BLOOD) +
    pigment(
      patch(
        "M-10 66C140 60 300 90 430 172L420 206C300 136 140 150-10 146Z",
        HIDE,
        spray(120, 80, 200, 40, CLAY, 0.8),
      ) +
        patch(
          "M-10 184C140 172 290 184 420 204V232C290 236 140 262-10 262Z",
          RED_OCHRE,
          spray(120, 196, 200, 30, RUST, 1),
        ) +
        patch(
          "M-10 306C140 310 310 282 430 226L444 262C330 340 160 412-10 410Z",
          COAL,
          spray(120, 340, 200, 60, EARTH, 0.9),
        ) +
        camel(70, 78, 0.44, 1, CREAM, { light: CHALK, shade: CLAY, far: CLAY, load: BLOOD }) +
        camel(184, 86, 0.4, 1, BONE, { light: CHALK, shade: CLAY, far: CLAY, load: COAL }) +
        camel(286, 114, 0.33, 1, CREAM, { light: CHALK, shade: CLAY, far: CLAY, load: BLOOD }) +
        painted(porters) +
        pack(74, 138, 21, STRAW) +
        pack(158, 138, 19, CREAM) +
        pack(238, 141, 18, STRAW) +
        patch(
          "M70 350C110 370 200 366 250 332 244 366 214 386 160 390 110 392 80 380 70 350Z",
          OCHRE,
          spray(130, 360, 70, 20, STRAW, 1),
        ) +
        limb(
          [
            [158, 362, 8],
            [156, 262, 7],
          ],
          HIDE,
        ) +
        patch(
          "M162 266C214 280 226 312 214 340L162 350Z",
          CREAM,
          spray(180, 290, 34, 40, CHALK, 1) + spray(214, 330, 30, 30, CLAY, 0.8),
        ) +
        patch("M150 276 104 344 150 348Z", RUST) +
        house(434, 150, 44, 110) +
        house(470, 186, 120, 104) +
        house(520, 116, 56, 150) +
        patch("M428 156C432 116 480 116 484 156Z", RED_OCHRE, spray(446, 130, 26, 20, RUST, 1)) +
        patch("M508 122 548 62 588 122Z", BLOOD, spray(534, 96, 28, 24, RUST, 1)) +
        patch("M462 192 530 150 600 192Z", HIDE, spray(510, 170, 40, 20, CLAY, 1)) +
        patch("M494 292V240C500 220 532 220 538 240V292Z", COAL),
    ) +
    fineLines(
      lined(porters) +
        ripples(
          [
            [16, 326, 2, 7],
            [260, 336, 3, 7],
            [340, 298, 3, 6],
            [30, 394, 6, 7],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [454, 184],
            [454, 208],
            [548, 140],
            [558, 208],
            [480, 210],
          ],
          5.5,
          SOOT,
        ) +
        stroke("M440 304q30 12 60 2t60 4 40-4", 5, HIDE) +
        dots(
          [
            [452, 340],
            [500, 352],
            [550, 338],
            [580, 360],
            [470, 380],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const bankersBalance = () => {
  const banker = inPose("front", {
    at: [330, 292],
    size: 1.12,
    skin: RED_OCHRE,
    light: STRAW,
    shade: BLOOD,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [-62, -36],
        [-110, -18],
      ],
      [
        [66, -60],
        [118, -112],
      ],
    ],
  });
  const coins = (x, count) =>
    Array.from({ length: count }, (unused, k) =>
      shaded(
        oval(x + (k % 3) * 2 - 2, 276 - k * 17, 42, 13, k % 2 === 0 ? BRIGHT : STRAW),
        spray(x - 14, 270 - k * 17, 36, 9, CHALK, 0.9) +
          spray(x + 22, 282 - k * 17, 30, 9, HIDE, 0.7),
      ),
    ).join("");
  const pan = (x, y) =>
    patch(
      `M${x - 44} ${y}H${x + 44}C${x + 34} ${y + 26} ${x - 34} ${y + 26} ${x - 44} ${y}Z`,
      BRIGHT,
      spray(x - 14, y + 4, 34, 14, CHALK, 1),
    );
  return (
    spray(330, 150, 260, 170, "#c98a2e", 0.45) +
    hand(560, 48, 0.46, 10, OCHRE) +
    farHerd(
      [
        ["stag", 60, 50, 0.24],
        ["stag", 160, 46, 0.2],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      banker.paint +
        patch(
          "M282 112C282 66 378 66 378 112 366 100 294 100 282 112Z",
          CREAM,
          spray(316, 84, 30, 20, CHALK, 1),
        ) +
        patch(
          "M-10 284C150 276 440 276 610 286V420H-10Z",
          BLOOD,
          spray(200, 290, 260, 30, RUST, 1) + spray(320, 410, 330, 60, SOOT, 0.9),
        ) +
        coins(58, 11) +
        coins(150, 7) +
        coins(236, 3) +
        limb(
          [
            [400, 178, 11],
            [464, 162, 16],
            [530, 152, 11],
          ],
          STRAW,
        ) +
        pan(404, 256) +
        pan(530, 222) +
        shaded(oval(512, 210, 16, 13, "#8d8073"), spray(508, 204, 12, 9, CHALK, 1)) +
        shaded(oval(544, 208, 18, 15, "#8d8073"), spray(540, 202, 13, 10, CHALK, 1)) +
        shaded(oval(404, 244, 17, 13, RUST)),
    ) +
    fineLines(
      within(fill("M0 0H600V282H0Z", COAL), banker.lines) +
        stroke("M402 180 368 254M402 180 442 254M530 154 494 220M530 154 566 220", 4, STRAW) +
        stroke(
          "M40 330 70 356 100 330 130 356 160 330 190 356 220 330 250 356 280 330 310 356 340 330 370 356 400 330 430 356 460 330 490 356 520 330 550 356 580 330",
          7,
          OCHRE,
        ) +
        dots(
          [
            [70, 334],
            [130, 334],
            [190, 334],
            [250, 334],
            [310, 334],
            [370, 334],
            [430, 334],
            [490, 334],
            [550, 334],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [300, 98],
            [330, 92],
            [360, 98],
          ],
          4.5,
          BLOOD,
        ),
    )
  );
};

const loadedCamel = () => {
  const trader = inPose("standing", {
    at: [96, 256],
    size: 0.88,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [24, -44],
        [60, -60],
      ],
      [
        [-30, -46],
        [-62, -66],
      ],
    ],
  });
  const roll = (y, colour, light, stripe) =>
    limb(
      [
        [316, y, 44],
        [462, y, 44],
      ],
      colour,
    ) +
    spray(360, y - 12, 90, 14, light, 0.9) +
    [340, 372, 404, 436]
      .map((x) =>
        limb(
          [
            [x, y - 18, 8],
            [x, y + 18, 8],
          ],
          stripe,
        ),
      )
      .join("");
  return (
    spray(390, 200, 260, 190, "#c2562f", 0.6) +
    hand(562, 44, 0.48, 10, OCHRE) +
    farHerd(
      [
        ["stag", 46, 60, 0.24],
        ["stag", 112, 52, 0.2],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch("M-10 378C150 368 440 370 610 380V420H-10Z", SOOT) +
        camel(388, 226, 1.28, -1, CREAM, { light: CHALK, shade: CLAY, far: CLAY }) +
        patch("M314 150H470L484 262H300Z", COAL, spray(360, 176, 80, 50, HIDE, 1)) +
        roll(144, OCHRE, CHALK, BLOOD) +
        roll(102, HIDE, CLAY, CREAM) +
        roll(60, BONE, CHALK, COAL) +
        trader.paint +
        patch(
          "M46 118C42 74 108 66 116 112 96 98 66 100 46 118Z",
          CREAM,
          spray(76, 88, 26, 18, CHALK, 1),
        ) +
        patch(
          "M250 196C266 196 270 214 274 230H234C238 214 236 196 250 196Z",
          BRIGHT,
          spray(246, 206, 14, 14, CHALK, 1),
        ),
    ) +
    fineLines(
      trader.lines +
        stroke("M150 198C170 196 176 150 190 128", 5, OCHRE) +
        stroke(
          "M308 236 326 220 344 236 362 220 380 236 398 220 416 236 434 220 452 236 474 222",
          7,
          CREAM,
        ) +
        strokes(
          [
            [312, 264, -3, 18],
            [340, 264, 0, 18],
            [370, 264, 0, 18],
            [400, 264, 0, 18],
            [430, 264, 0, 18],
            [460, 264, 2, 18],
          ],
          6,
          OCHRE,
        ) +
        dots([[250, 236]], 5, COAL) +
        dots(
          [
            [30, 398],
            [180, 392],
            [290, 400],
            [520, 394],
          ],
          5,
          CLAY,
        ),
    )
  );
};

export const TECHS = {
  "Trade Routes": { seed: 383, draw: threeRoadsToTown },
  "Merchant Bank": { seed: 384, draw: bankersBalance },
  Merchant: { seed: 385, draw: loadedCamel },
};
