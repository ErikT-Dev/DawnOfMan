import { ground } from "../background.mjs";
import { face, lined, painted, person } from "../figures.mjs";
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
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bandsOn, bulk, farHerd, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const swanOnTheDish = () => {
  const cook = inPose("standing", {
    at: [512, 256],
    size: 0.86,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [30, -40],
        [64, -20],
      ],
      [
        [42, -54],
        [84, -36],
      ],
    ],
  });
  const berry = (x, y, colour, light) =>
    shaded(oval(x, y, 15, 14, colour), spray(x - 5, y - 6, 12, 10, light, 1));
  return (
    spray(240, 190, 300, 180, "#f0dcae", 0.6) +
    hand(560, 40, 0.42, 10, BLOOD) +
    softly(
      [
        [
          [220, 116, 10],
          [236, 84, 14],
          [216, 46, 12],
        ],
        [
          [286, 112, 10],
          [302, 78, 14],
          [284, 40, 12],
        ],
      ],
      CHALK,
      4,
    ) +
    pigment(
      patch(
        "M-10-10H470C456 90 472 250 458 372H-10Z",
        HIDE,
        spray(220, 130, 220, 110, CLAY, 0.8) + spray(20, 340, 180, 90, SOOT, 0.8),
      ) +
        patch(
          "M-10 366C150 356 440 358 610 368V420H-10Z",
          BLOOD,
          spray(200, 372, 260, 20, RUST, 1),
        ) +
        shaded(
          limb(
            [
              [104, 240, 40],
              [66, 174, 28],
              [82, 116, 25],
              [62, 74, 27],
              [52, 66, 25],
            ],
            CREAM,
          ),
          spray(60, 110, 24, 80, CHALK, 1),
        ) +
        patch("M46 54C24 58 8 70 0 82 18 86 40 84 54 80Z", BRIGHT) +
        limbs(
          [
            [
              [356, 236, 40],
              [398, 190, 36],
              [408, 140, 13],
            ],
            [
              [362, 244, 38],
              [426, 204, 32],
              [446, 160, 12],
            ],
            [
              [350, 230, 36],
              [368, 178, 30],
              [364, 132, 11],
            ],
          ],
          CREAM,
        ) +
        patch(
          "M70 262C76 186 160 148 244 152 330 156 392 200 388 262 384 306 330 324 230 324S68 314 70 262Z",
          CLAY,
          spray(190, 186, 120, 50, STRAW, 1) + spray(260, 320, 180, 60, BLOOD, 0.9),
        ) +
        patch(
          "M160 236C200 200 290 202 318 238 280 262 250 262 226 284 200 272 172 262 160 236Z",
          RUST,
          spray(220, 224, 60, 20, STRAW, 0.9),
        ) +
        patch(
          "M14 318H444C424 352 330 362 230 362S34 352 14 318Z",
          COAL,
          spray(200, 326, 190, 16, SOOT, 1),
        ) +
        [
          [52, 312],
          [88, 318],
          [126, 320],
          [166, 322],
          [208, 323],
          [250, 323],
          [292, 322],
          [332, 319],
          [370, 315],
          [406, 311],
        ]
          .map(([x, y], k) =>
            berry(x, y, k % 3 === 1 ? BRIGHT : RED_OCHRE, k % 3 === 1 ? CHALK : RUST),
          )
          .join("") +
        cook.paint +
        patch(
          "M466 116C450 86 474 66 494 74 504 56 532 62 534 78 556 82 556 104 540 116L534 126H474Z",
          RED_OCHRE,
          spray(488, 80, 30, 22, RUST, 1),
        ),
    ) +
    fineLines(
      cook.lines +
        oval(58, 66, 5, 5, COAL) +
        stroke("M178 236Q220 216 296 236M196 252Q228 240 268 250", 5, BLOOD) +
        strokes(
          [
            [110, 214, 16, -14],
            [140, 192, 18, -10],
            [106, 262, 18, -4],
            [330, 208, 16, 10],
            [344, 250, 18, 6],
            [120, 288, 20, 4],
            [300, 290, 22, -4],
          ],
          5,
          HIDE,
        ) +
        dots(
          [
            [70, 340],
            [120, 346],
            [180, 350],
            [240, 350],
            [300, 348],
            [360, 344],
          ],
          5,
          OCHRE,
        ) +
        dots(
          [
            [60, 394],
            [180, 390],
            [320, 394],
            [420, 388],
          ],
          5,
          SOOT,
        ),
    )
  );
};

const onTheCouch = () => {
  const SKIN = "#1c100b";
  const behind = [
    [
      [338, 240, 48],
      [440, 252, 38],
      [520, 278, 22],
      [558, 280, 13],
    ],
    [
      [236, 186, 28],
      [184, 218, 23],
      [186, 256, 18],
    ],
  ];
  const noble = [
    [
      [336, 236, 60],
      [286, 214, 54],
      [240, 180, 54],
    ],
    [
      [238, 172, 26],
      [232, 148, 24],
    ],
    [
      [338, 230, 52],
      [430, 204, 40],
      [500, 252, 23],
      [540, 250, 14],
    ],
  ];
  const raised = [
    [
      [252, 186, 27],
      [308, 194, 22],
      [350, 148, 15],
    ],
  ];
  const head = face({ at: [240, 116], size: 1.08, skin: "#2a150d", light: "#a4522c", hair: "bun" });
  const skirt = limb(
    [
      [318, 232, 66],
      [372, 224, 58],
      [414, 214, 50],
    ],
    OCHRE,
  );
  const couch =
    "M112 214C120 190 150 190 166 214 176 244 200 262 260 264 360 266 480 268 566 274 590 282 588 318 572 330 440 338 270 338 142 334 112 320 104 260 112 214Z";
  const servant = person({
    size: 0.74,
    seed: 9,
    skin: "#d8944a",
    light: "#f0c88a",
    shade: HIDE,
    mark: BLOOD,
    pelt: CREAM,
    hair: "short",
    hip: [52, 268],
    chest: [54, 206],
    head: [64, 152],
    legs: [
      [
        [40, 318],
        [38, 370],
        [58, 378],
      ],
      [
        [66, 318],
        [68, 370],
        [88, 378],
      ],
    ],
    arms: [
      [
        [88, 206],
        [104, 166],
      ],
      [
        [84, 226],
        [108, 194],
      ],
    ],
  });
  const plume = (turn, long) =>
    placed(
      128,
      96,
      1,
      turn,
      fill(`M0 0C-17-24-18 ${-long + 14} 0 ${-long} 18 ${-long + 14} 17-24 0 0Z`, CREAM) +
        fill(
          `M-13 ${-long + 24}C-10 ${-long + 4} 10 ${-long + 4} 13 ${-long + 24} 4 ${-long + 30}-4 ${-long + 30}-13 ${-long + 24}Z`,
          COAL,
        ),
    );
  const cat = [
    [
      [300, 374, 40],
      [368, 366, 44],
      [430, 368, 46],
    ],
    [
      [300, 366, 34],
      [272, 344, 34],
    ],
    [
      [272, 344, 36],
      [252, 350, 22],
    ],
    [
      [316, 384, 20],
      [272, 392, 15],
      [240, 394, 12],
    ],
    [
      [430, 382, 28],
      [398, 394, 15],
      [372, 396, 12],
    ],
    [
      [446, 366, 14],
      [500, 384, 11],
      [548, 366, 11],
      [560, 348, 8],
    ],
  ];
  return (
    spray(330, 150, 290, 170, "#c8763a", 0.8) +
    farHerd(
      [
        ["bison", 452, 58, 0.6],
        ["bison", 534, 74, 0.45],
      ],
      "#d08a50",
      0.6,
    ) +
    hand(560, 170, 0.5, 12, OCHRE) +
    pigment(
      ground(398, "#3a140c") +
        stroke("M150 330 144 372M552 328 560 366", 15, STRAW) +
        patch(
          couch,
          CREAM,
          spray(340, 336, 280, 44, "#8a5a34", 0.95) + spray(140, 200, 40, 40, CHALK, 0.8),
        ),
    ) +
    fineLines(
      within(
        fill(couch, COAL),
        fur(31, 46, 116, 280, 460, 50, 1, 13, 2.8, ["#8a5a34", BONE]) +
          dots(
            [
              [136, 250],
              [150, 284],
              [196, 290],
              [240, 306],
              [292, 292],
              [344, 312],
              [398, 296],
              [452, 314],
              [506, 298],
              [548, 312],
              [172, 312],
            ],
            7,
            SOOT,
          ),
      ),
    ) +
    pigment(
      limbs(behind, "#4a2010") +
        softly(noble, STRAW, 12) +
        bulk(noble, SKIN, { light: "#6a3018", shade: COAL }) +
        skirt +
        head.paint +
        softly(raised, "#d8944a", 10) +
        limbs(raised, SKIN) +
        patch(
          "M330 92C348 98 374 96 390 86 388 112 376 132 356 152 346 160 340 154 344 144 340 128 334 110 330 92Z",
          CHALK,
          spray(376, 130, 26, 34, "#a4744a", 0.8),
        ) +
        stroke("M108 236 126 92", 8, STRAW) +
        [-64, -32, 0, 32, 64].map((turn, k) => plume(turn, 82 - Math.abs(k - 2) * 6)).join("") +
        servant.paint +
        softly(cat, "#3a140c", 12) +
        bulk(cat, OCHRE, { light: STRAW, shade: HIDE }) +
        fill("M262 330 262 314 276 326ZM280 326 292 314 292 332Z", OCHRE),
    ) +
    fineLines(
      servant.lines +
        head.lines +
        within(skirt, fur(7, 46, 280, 180, 170, 90, 10, 4, 2.6, [SOOT, HIDE])) +
        bandsOn(
          [
            [262, 198, 2.3, 20],
            [274, 206, 2.2, 20],
            [286, 213, 2.1, 20],
            [470, 230, 2.4, 11],
            [480, 238, 2.4, 11],
            [326, 176, 0.8, 9],
            [334, 167, 0.8, 9],
          ],
          4.6,
        ) +
        dots(
          [
            [214, 154],
            [222, 162],
            [234, 166],
            [246, 163],
            [255, 156],
          ],
          4.8,
          CHALK,
        ) +
        stroke("M334 102C350 108 372 106 386 98", 5, BLOOD) +
        dots(
          Array.from({ length: 30 }, (unused, k) => [
            302 + (k % 10) * 15 + (k % 3) * 3,
            354 + Math.floor(k / 10) * 11 + (k % 2) * 4,
          ]),
          3.3,
          COAL,
        ) +
        dots(
          [
            [480, 377],
            [500, 383],
            [520, 379],
            [540, 369],
            [554, 354],
            [282, 338],
          ],
          3,
          COAL,
        ) +
        oval(260, 343, 4, 3, CREAM) +
        dots([[259, 343]], 2.2, COAL) +
        fill("M240 348 248 344 248 352Z", COAL) +
        dots(
          Array.from({ length: 9 }, (unused, k) => [430 + k * 15, 118 + (k % 2) * 11]),
          3.4,
          STRAW,
        ),
    )
  );
};

const ladyWithTrain = () => {
  const lady = face({
    at: [330, 150],
    size: 1.28,
    look: 1,
    turn: -8,
    skin: CLAY,
    light: CHALK,
    hair: "bun",
    hairColour: CREAM,
    mark: BLOOD,
    eye: CHALK,
  });
  const bearer = (x, y, size, skin, pelt, hair) =>
    inPose("standing", {
      at: [x, y],
      size,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      shade: SOOT,
      pelt,
      hair,
      arms: [
        [
          [26, -40],
          [54, -14],
        ],
        [
          [32, -44],
          [62, -20],
        ],
      ],
    });
  const bearers = [
    bearer(44, 302, 0.56, RED_OCHRE, CREAM, "short"),
    bearer(124, 302, 0.56, CLAY, BLOOD, "bun"),
  ];
  const curl = (x, y, r) =>
    shaded(
      oval(x, y, r, r * 0.86, CREAM),
      spray(x - 6, y - 8, r, r * 0.8, CHALK, 1) + spray(x + 10, y + 14, r, r * 0.7, CLAY, 0.8),
    );
  return (
    spray(330, 170, 240, 200, "#c98a2e", 0.7) +
    hand(44, 48, 0.5, -10, OCHRE) +
    farHerd(
      [
        ["stag", 130, 70, 0.26],
        ["stag", 204, 60, 0.2],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch("M-10 384C150 376 440 376 610 386V420H-10Z", HIDE) +
        patch(
          "M292 212C250 270 170 300 84 300 90 340 150 384 262 396H440C432 330 402 260 372 214Z",
          BLOOD,
          spray(240, 300, 120, 70, RUST, 1) + spray(400, 380, 120, 60, SOOT, 0.8),
        ) +
        patch(
          "M314 210C300 270 296 340 300 398H424C416 330 392 260 364 210Z",
          BRIGHT,
          spray(332, 270, 30, 90, CHALK, 0.9) + spray(400, 380, 50, 60, HIDE, 0.8),
        ) +
        painted(bearers) +
        bulk(
          [
            [
              [326, 188, 36],
              [328, 214, 44],
            ],
            [
              [300, 222, 44],
              [332, 232, 60],
              [362, 222, 42],
            ],
          ],
          CLAY,
          { light: CHALK, shade: HIDE },
        ) +
        patch(
          "M286 226C310 252 350 252 378 226L386 292C360 306 316 306 290 292Z",
          BLOOD,
          spray(320, 250, 40, 30, RUST, 1),
        ) +
        lady.paint +
        curl(292, 120, 30) +
        curl(336, 104, 34) +
        curl(296, 84, 32) +
        curl(334, 68, 32) +
        curl(302, 50, 29) +
        curl(330, 34, 26) +
        patch(
          "M286 30 292 0 306 14 318-8 330 14 346-2 348 30Z",
          BRIGHT,
          spray(310, 10, 24, 18, CHALK, 1),
        ) +
        limb(
          [
            [372, 232, 30],
            [420, 256, 25],
            [462, 216, 19],
          ],
          CLAY,
        ) +
        limb(
          [
            [448, 208, 20],
            [478, 204, 15],
          ],
          CREAM,
        ) +
        patch(
          "M454 200C436 160 442 116 464 100 478 88 500 94 502 110 510 140 500 180 484 204L470 246 460 240Z",
          COAL,
          spray(464, 140, 24, 50, HIDE, 1),
        ) +
        patch("M498 104C514 104 520 116 514 126 508 118 502 118 496 118Z", BRIGHT),
    ) +
    fineLines(
      within(patch("M-10-10H610V420H-10Z", COAL), lady.lines) +
        lined(bearers) +
        oval(488, 108, 5, 5, CREAM) +
        dots(
          [
            [298, 220],
            [312, 230],
            [328, 234],
            [344, 232],
            [358, 224],
          ],
          6,
          CHALK,
        ) +
        strokes(
          [
            [474, 142, 16, 4],
            [472, 158, 16, 4],
            [470, 174, 15, 4],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [292, 118],
            [336, 104],
            [298, 82],
            [334, 68],
            [304, 50],
          ],
          5,
          BLOOD,
        ) +
        stroke("M306 376 322 360 338 376 354 360 370 376 386 360 402 376 416 362", 6, BLOOD) +
        stroke("M112 312C160 356 220 374 288 380", 7, BRIGHT) +
        dots(
          [
            [200, 316],
            [240, 300],
            [246, 340],
            [190, 338],
            [274, 330],
          ],
          5,
          BRIGHT,
        ),
    )
  );
};

export const TECHS = {
  "Culinary Art": { seed: 429, draw: swanOnTheDish },
  Luxury: { seed: 430, draw: onTheCouch },
  Aristocracy: { seed: 431, draw: ladyWithTrain },
};
