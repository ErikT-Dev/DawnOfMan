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
import { bandsOn, bulk, farHerd, fist, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, line, placed } from "../shapes.mjs";

const chariotAtGallop = () => {
  const horse = (x, y, coat, light, far, mane) => {
    const body = [
      [
        [-92, 4, 72],
        [-20, 2, 62],
        [52, -8, 70],
      ],
      [
        [60, -18, 60],
        [106, -66, 42],
        [122, -84, 36],
      ],
      [
        [118, -86, 42],
        [148, -58, 36],
        [168, -34, 34],
        [172, -28, 31],
      ],
      [
        [-98, 10, 58],
        [-138, 42, 26],
        [-176, 40, 16],
        [-196, 62, 11],
      ],
      [
        [62, 8, 46],
        [112, 34, 23],
        [152, 26, 15],
        [164, 48, 11],
      ],
    ];
    return placed(
      x,
      y,
      1,
      -4,
      limbs(
        [
          [
            [-80, 14, 46],
            [-104, 62, 22],
            [-146, 74, 14],
          ],
          [
            [56, 10, 38],
            [104, 50, 19],
            [92, 82, 12],
          ],
        ],
        far,
      ) +
        limb(
          [
            [-120, -16, 24],
            [-166, -38, 24],
            [-204, -24, 8],
          ],
          mane,
        ) +
        bulk(body, coat, { light }) +
        limb(
          [
            [126, -108, 12],
            [102, -98, 22],
            [70, -58, 28],
            [34, -30, 12],
          ],
          mane,
        ) +
        limbs(
          [
            [
              [112, -98, 13],
              [108, -117, 5],
            ],
            [
              [125, -98, 12],
              [127, -116, 5],
            ],
          ],
          coat,
        ) +
        limb(
          [
            [160, -28, 5],
            [172, -26, 5],
          ],
          COAL,
        ) +
        oval(134, -80, 5, 4.4, CREAM) +
        dots([[136, -80]], 2.6, COAL) +
        bandsOn(
          [
            [-20, 0, 1.4, 18],
            [-4, 0, 1.4, 18],
            [12, 0, 1.4, 18],
          ],
          5,
          coat === COAL ? CREAM : OCHRE,
        ),
    );
  };
  const looks = { size: 0.62, skin: COAL, light: HIDE };
  const driver = inPose("standing", {
    ...looks,
    at: [172, 196],
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [44, -60],
        [92, -46],
      ],
      [
        [40, -48],
        [96, -32],
      ],
    ],
  });
  const archer = inPose("standing", {
    ...looks,
    at: [84, 190],
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [50, -92],
        [104, -98],
      ],
      [
        [-34, -92],
        [14, -98],
      ],
    ],
  });
  return (
    spray(300, 330, 330, 80, CLAY, 0.6) +
    hand(40, 40, 0.46, -10, BLOOD) +
    farHerd([["stag", 280, 60, 0.24]]) +
    pigment(
      patch("M-10 376C160 366 420 380 610 372V420H-10Z", HIDE) +
        horse(392, 164, HIDE, CLAY, EARTH, SOOT) +
        limb(
          [
            [170, 284, 13],
            [290, 262, 12],
            [420, 236, 11],
          ],
          SOOT,
        ) +
        horse(366, 240, RED_OCHRE, RUST, BLOOD, COAL) +
        archer.paint +
        driver.paint +
        limb(
          [
            [144, 62, 6],
            [168, 92, 10],
            [172, 130, 11],
            [168, 166, 10],
            [144, 196, 6],
          ],
          RED_OCHRE,
        ) +
        patch(
          "M30 204C90 194 160 198 224 186 232 230 222 266 202 288H56C36 262 28 234 30 204Z",
          BRIGHT,
          spray(100, 214, 80, 34, STRAW, 1) + spray(130, 290, 110, 34, HIDE, 0.9),
        ) +
        stroke(`${line([...around(16, 118, 310, 62, 62), [180, 310]])}`, 17, SOOT) +
        limbs(
          around(6, 118, 310, 56, 56, 0.3, 0.3 + Math.PI * 2).map(([x, y]) => [
            [118, 310, 12],
            [x, y, 9],
          ]),
          SOOT,
        ) +
        oval(118, 310, 15, 15, RUST),
    ) +
    fineLines(
      archer.lines +
        driver.lines +
        stroke("M232 172C320 176 420 186 516 198M232 178C340 170 440 140 566 122", 4, SOOT) +
        stroke("M144 62 92 129 144 196", 3.4, HIDE) +
        stroke("M88 129H210", 5, COAL) +
        fill("M206 118 230 129 206 140Z", "#5d5248") +
        stroke("M48 236 70 222 92 236 114 222 136 236 158 222 180 236 202 220", 7, BLOOD) +
        strokes(
          [
            [20, 286, -18, -8],
            [30, 350, -30, 4],
            [34, 328, -34, -4],
            [250, 354, 30, -6],
            [330, 350, 34, 4],
            [440, 344, 30, -4],
          ],
          6,
          HIDE,
        ) +
        dots(
          [
            [230, 340],
            [290, 336],
            [380, 356],
            [480, 350],
            [16, 316],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const sixSpokedWheel = () => {
  const [x, y] = [270, 204];
  const maker = fist({
    at: [452, 232],
    size: 1.02,
    turn: 8,
    flip: -1,
    skin: COAL,
    light: HIDE,
    elbow: [-230, 60],
  });
  return (
    spray(270, 204, 300, 220, "#c2662f", 0.7) +
    farHerd(
      [
        ["stag", 540, 60, 0.26, -1],
        ["stag", 490, 70, 0.2, -1],
      ],
      CLAY,
      0.6,
    ) +
    hand(40, 46, 0.52, -10, OCHRE) +
    pigment(
      patch("M-10 384C150 376 440 378 610 386V420H-10Z", SOOT) +
        patch(
          "M590 398C586 340 550 312 508 318L526 344 504 358 520 398Z",
          HIDE,
          spray(540, 330, 50, 30, CLAY, 1),
        ) +
        limbs(
          around(6, x, y, 150, 150, Math.PI / 6, (Math.PI * 13) / 6).map(([toX, toY]) => [
            [x, y, 32],
            [(x + toX) / 2, (y + toY) / 2, 25],
            [toX, toY, 32],
          ]),
          OCHRE,
        ) +
        limbs(
          around(6, x, y, 146, 146, Math.PI / 6, (Math.PI * 13) / 6).map(([toX, toY]) => [
            [x - 3, y - 4, 10],
            [toX - 3, toY - 4, 8],
          ]),
          STRAW,
        ) +
        shaded(
          stroke(line([...around(24, x, y, 158, 158), [x + 158, y]]), 40, CREAM),
          spray(x - 60, y - 120, 200, 90, CHALK, 1) + spray(x + 60, y + 170, 220, 60, CLAY, 0.9),
        ) +
        shaded(oval(x, y, 40, 40, RED_OCHRE), spray(x - 10, y - 14, 34, 30, RUST, 1)) +
        oval(x, y, 15, 15, COAL) +
        maker.paint,
    ) +
    fineLines(
      maker.lines +
        stroke(line([...around(24, x, y, 158, 158), [x + 158, y]]), 5, RED_OCHRE) +
        dots(around(6, x, y, 158, 158, Math.PI / 6, (Math.PI * 13) / 6), 8, HIDE) +
        dots(around(8, x, y, 27, 27), 3.4, CREAM) +
        strokes(
          [
            [470, 120, 16, -18],
            [452, 104, 8, -22],
            [486, 140, 22, -10],
          ],
          6,
          CREAM,
        ) +
        stroke("M536 340 566 370M526 362 552 388", 5, SOOT),
    )
  );
};

const bowlOnTheWheel = () => {
  const palm = (look) =>
    placed(
      300 - look * 118,
      196,
      1,
      0,
      bulk(
        [
          [
            [-250, 70, 84],
            [-120, 26, 66],
            [-50, 4, 58],
          ],
          [
            [-46, -16, 50],
            [-20, 26, 50],
          ],
        ],
        COAL,
        { light: HIDE },
      ) +
        [
          [-30, -58, 24],
          [-12, -30, 38],
          [10, -6, 46],
          [32, 20, 40],
        ]
          .map(([from, to, reach]) =>
            bulk(
              [
                [
                  [-40, from * 0.8, 26],
                  [reach * 0.4, (from + to) / 2, 23],
                  [reach, to, 16],
                ],
              ],
              COAL,
              { light: HIDE, shade: COAL },
            ),
          )
          .join("") +
        bandsOn(
          [
            [-110, 24, 1.3, 27],
            [-128, 28, 1.3, 27],
            [-146, 32, 1.3, 27],
          ],
          7,
          CREAM,
        ),
      look,
    );
  return (
    spray(300, 160, 300, 190, "#fbecc0", 0.75) +
    hand(48, 46, 0.52, -10, BLOOD) +
    farHerd([["stag", 536, 50, 0.24, -1]]) +
    pigment(
      patch("M-10 392H610V420H-10Z", HIDE) +
        limb(
          [
            [300, 300, 44],
            [300, 390, 50],
          ],
          HIDE,
        ) +
        shaded(oval(300, 386, 180, 22, SOOT), spray(300, 372, 150, 12, HIDE, 1)) +
        shaded(oval(300, 304, 238, 42, SOOT), spray(300, 290, 220, 26, HIDE, 1)) +
        oval(300, 294, 176, 24, EARTH) +
        patch(
          "M176 92C178 180 216 256 252 292 280 302 320 302 348 292 384 256 422 180 424 92Z",
          RED_OCHRE,
          spray(250, 140, 80, 110, RUST, 1) + spray(300, 306, 150, 50, SOOT, 0.8),
        ) +
        shaded(oval(300, 92, 125, 31, RUST), spray(270, 80, 80, 20, STRAW, 0.8)) +
        oval(300, 98, 100, 19, SOOT) +
        palm(1) +
        palm(-1),
    ) +
    fineLines(
      stroke("M232 222Q300 246 368 222M222 200Q300 226 378 200M252 268Q300 282 348 268", 6, CREAM) +
        stroke("M104 314Q180 336 262 338M496 314Q440 330 370 337", 6, OCHRE) +
        stroke("M142 60Q190 26 256 20M458 60Q410 26 344 20M170 46Q200 34 220 34", 7, HIDE) +
        dots(
          [
            [196, 390],
            [400, 392],
            [452, 388],
          ],
          5,
          CLAY,
        ) +
        dots(
          [
            [126, 286],
            [160, 278],
            [440, 278],
            [476, 288],
          ],
          6,
          RUST,
        ),
    )
  );
};

export const TECHS = {
  Chariot: { seed: 310, draw: chariotAtGallop },
  Spoke: { seed: 311, draw: sixSpokedWheel },
  "Potters Wheel": { seed: 312, draw: bowlOnTheWheel },
};
