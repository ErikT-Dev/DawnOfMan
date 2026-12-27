import { ox } from "../beasts.mjs";
import { face, lined, painted } from "../figures.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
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
import { bandsOn, bulk, farHerd, hairs, mirrored, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const motherOfSprouts = () => {
  const arms = mirrored([
    [256, 150, 42],
    [178, 176, 34],
    [140, 108, 28],
  ]);
  const leaf = (turn, colour, light) =>
    placed(
      0,
      0,
      1,
      turn,
      patch("M0 0C-26-20-28-58 0-92 28-58 26-20 0 0Z", colour, spray(-8, -56, 18, 34, light, 0.9)) +
        stroke("M0-8V-70", 4, HIDE),
    );
  const sprout = (x) =>
    placed(
      x,
      92,
      0.96,
      0,
      limb(
        [
          [0, 20, 11],
          [0, -10, 9],
        ],
        OCHRE,
      ) +
        leaf(-78, OCHRE, STRAW) +
        leaf(78, OCHRE, STRAW) +
        leaf(0, CREAM, CHALK),
    );
  const mother = face({
    at: [300, 74],
    size: 1.36,
    isFront: true,
    skin: RUST,
    light: STRAW,
    hair: "long",
  });
  const dancers = [
    [56, 330, 1, CREAM],
    [130, 338, 1, OCHRE],
    [470, 338, -1, OCHRE],
    [544, 330, -1, CREAM],
  ].map(([x, y, look, pelt]) =>
    inPose("running", {
      at: [x, y],
      size: 0.42,
      look,
      skin: BLOOD,
      light: RUST,
      pelt,
      hair: "bun",
      arms: [
        [
          [70, -110],
          [92, -156],
        ],
        [
          [-10, -112],
          [-34, -150],
        ],
      ],
    }),
  );
  const legs = mirrored([
    [266, 300, 74],
    [260, 350, 48],
    [264, 410, 38],
  ]);
  return (
    spray(300, 200, 310, 230, "#c2662f", 0.8) +
    pigment(
      patch("M-10 384C150 374 450 374 610 386V420H-10Z", SOOT) +
        sprout(136) +
        sprout(464) +
        bulk(
          [
            ...legs,
            ...arms,
            [
              [300, 112, 40],
              [300, 150, 96],
              [300, 230, 150],
              [300, 296, 130],
            ],
          ],
          RUST,
          { light: STRAW, shade: BLOOD },
        ) +
        strokes(
          [124, 136, 148, 452, 464, 476].map((x) => [
            x,
            104,
            (x < 300 ? x - 136 : x - 464) * 0.5,
            -24,
          ]),
          8,
          RUST,
        ) +
        limb(
          [
            [226, 300, 24],
            [300, 326, 26],
            [374, 300, 24],
          ],
          BLOOD,
        ) +
        strokes(
          Array.from({ length: 9 }, (unused, k) => [
            236 + k * 16,
            318 + Math.sin((k * Math.PI) / 8) * 12,
            0,
            34,
          ]),
          8,
          BLOOD,
        ) +
        shaded(
          oval(300, 232, 72, 70, CREAM),
          spray(280, 206, 60, 50, CHALK, 1) + spray(310, 300, 90, 40, CLAY, 0.9),
        ) +
        mother.paint +
        painted(dancers),
    ) +
    fineLines(
      mother.lines +
        lined(dancers) +
        stroke(
          "M300 232C312 220 326 236 314 250 296 266 270 248 276 222 284 192 330 188 344 220 356 256 326 288 290 282",
          8,
          RED_OCHRE,
        ) +
        bandsOn(
          [
            [186, 164, 2.2, 15],
            [200, 172, 1.9, 15],
            [414, 164, 0.94, 15],
            [400, 172, 1.24, 15],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [262, 134],
            [278, 146],
            [300, 150],
            [322, 146],
            [338, 134],
          ],
          6,
          CREAM,
        ) +
        dots(
          [
            [96, 390],
            [140, 396],
            [184, 390],
            [228, 396],
            [372, 396],
            [416, 390],
            [460, 396],
            [504, 390],
            [40, 396],
            [560, 396],
          ],
          5,
          STRAW,
        ) +
        dots(
          [
            [60, 190],
            [84, 214],
            [48, 226],
            [540, 190],
            [516, 214],
            [552, 226],
          ],
          5,
          STRAW,
        ),
    )
  );
};

const oxAtTheSled = () => {
  const ox = [
    [
      [352, 176, 116],
      [272, 178, 124],
      [196, 190, 128],
    ],
    [
      [196, 176, 96],
      [140, 214, 74],
      [104, 252, 56],
    ],
    [
      [108, 246, 62],
      [72, 284, 42],
      [54, 304, 34],
    ],
    [
      [214, 230, 56],
      [170, 304, 30],
      [196, 372, 24],
    ],
    [
      [376, 200, 74],
      [410, 282, 34],
      [446, 370, 24],
    ],
  ];
  const driver = inPose("standing", {
    at: [534, 196],
    size: 0.76,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "bun",
    arms: [
      [
        [44, -96],
        [74, -128],
      ],
      [
        [36, -40],
        [66, -50],
      ],
    ],
  });
  return (
    spray(260, 210, 310, 200, "#c2662f", 0.7) +
    hand(46, 46, 0.54, -10, OCHRE) +
    farHerd(
      [
        ["stag", 120, 62, 0.28],
        ["stag", 172, 74, 0.2],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        "M-10 366C150 354 440 356 610 368V420H-10Z",
        SOOT,
        spray(300, 370, 300, 16, HIDE, 0.8),
      ) +
        limbs(
          [
            [
              [246, 220, 50],
              [242, 300, 28],
              [270, 368, 22],
            ],
            [
              [338, 210, 56],
              [344, 290, 30],
              [382, 368, 22],
            ],
          ],
          CLAY,
        ) +
        limb(
          [
            [404, 160, 14],
            [430, 220, 10],
            [420, 280, 18],
          ],
          CLAY,
        ) +
        limbs(
          [
            [
              [128, 222, 20],
              [90, 206, 17],
              [70, 164, 6],
            ],
            [
              [108, 230, 20],
              [62, 226, 17],
              [34, 190, 6],
            ],
          ],
          STRAW,
        ) +
        bulk(
          [
            [
              [140, 226, 28],
              [168, 244, 22],
              [180, 262, 10],
            ],
          ],
          CLAY,
          { light: STRAW },
        ) +
        bulk(ox, CREAM, { light: CHALK, shade: CLAY }) +
        within(
          limbs(ox, COAL),
          oval(320, 160, 58, 42, HIDE) +
            oval(420, 250, 40, 60, HIDE) +
            oval(250, 236, 30, 22, HIDE),
        ) +
        limb(
          [
            [172, 110, 26],
            [186, 180, 26],
            [176, 258, 24],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [186, 190, 11],
            [300, 226, 10],
            [446, 316, 10],
          ],
          BLOOD,
        ) +
        bulk(
          [
            [
              [150, 118, 28],
              [178, 104, 34],
              [214, 112, 28],
            ],
          ],
          EARTH,
          { light: CLAY },
        ) +
        driver.paint +
        patch(
          "M430 304C436 292 590 290 598 304L600 356H428Z",
          "#8d8073",
          spray(480, 300, 80, 28, CHALK, 0.8) + spray(520, 360, 110, 30, SOOT, 0.8),
        ) +
        limb(
          [
            [404, 350, 16],
            [430, 372, 18],
            [610, 374, 18],
          ],
          OCHRE,
        ) +
        limb(
          [
            [486, 100, 7],
            [430, 60, 6],
            [360, 66, 4],
          ],
          STRAW,
        ),
    ) +
    fineLines(
      driver.lines +
        hairs(ox.slice(0, 2), 7, 40, [9, 9], [CLAY, HIDE]) +
        oval(100, 262, 9, 7, BONE) +
        dots([[98, 263]], 5, COAL) +
        oval(46, 302, 6, 7, COAL) +
        stroke("M54 322Q66 322 76 312", 4, HIDE) +
        dots(
          [
            [176, 140],
            [184, 166],
            [186, 192],
            [182, 218],
            [178, 242],
          ],
          6,
          CREAM,
        ) +
        strokes(
          [
            [22, 300, -20, -8],
            [20, 316, -22, 4],
          ],
          6,
          CREAM,
        ) +
        dots(
          [
            [466, 324],
            [510, 334],
            [556, 322],
            [580, 340],
          ],
          5,
          SOOT,
        ) +
        dots(
          [
            [466, 388],
            [490, 394],
            [230, 388],
            [252, 394],
            [300, 390],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const cuttingFurrow = () => {
  const curls = [
    [112, 336, 0.86],
    [184, 312, 1],
    [262, 288, 1.12],
  ];
  const crow = (x, y, size, look) =>
    placed(
      x,
      y,
      size,
      0,
      limbs(
        [
          [
            [-4, 14, 5],
            [-6, 36, 5],
          ],
          [
            [6, 14, 5],
            [6, 36, 5],
          ],
        ],
        COAL,
      ) +
        bulk(
          [
            [
              [-46, 16, 10],
              [-10, 2, 34],
              [16, -8, 28],
            ],
            [
              [18, -14, 24],
              [28, -24, 22],
            ],
          ],
          COAL,
          { light: HIDE },
        ) +
        limb(
          [
            [36, -24, 10],
            [56, -18, 3],
          ],
          OCHRE,
        ) +
        oval(30, -27, 3, 3, CREAM),
      look,
    );
  return (
    spray(330, 170, 290, 200, "#e0a878", 0.65) +
    farHerd([
      ["bison", 80, 60, 0.5],
      ["stag", 176, 66, 0.28],
    ]) +
    pigment(
      patch(
        "M-10 366C120 330 300 290 420 300 480 296 550 280 610 270V420H-10Z",
        SOOT,
        spray(480, 300, 170, 26, HIDE, 1) + spray(200, 410, 280, 40, EARTH, 0.9),
      ) +
        curls
          .map(([x, y, size]) =>
            placed(
              x,
              y,
              size,
              -8,
              shaded(
                limb(
                  [
                    [-48, 40, 34],
                    [-44, -14, 40],
                    [2, -44, 40],
                    [40, -14, 34],
                    [24, 14, 26],
                    [4, 2, 14],
                  ],
                  EARTH,
                ),
                spray(-10, -56, 60, 34, CLAY, 1) + spray(-10, 40, 70, 34, SOOT, 0.7),
              ),
            ),
          )
          .join("") +
        limb(
          [
            [352, 184, 34],
            [470, 112, 32],
            [620, 30, 30],
          ],
          COAL,
        ) +
        bulk(
          [
            [
              [226, 34, 32],
              [288, 96, 36],
              [352, 210, 42],
              [388, 286, 46],
            ],
          ],
          BLOOD,
          { light: RUST, shade: SOOT },
        ) +
        limb(
          [
            [196, 48, 26],
            [260, 22, 26],
          ],
          CREAM,
        ) +
        patch(
          "M352 256 418 240C436 290 446 330 448 366 410 350 372 316 352 256Z",
          "#8d8073",
          spray(394, 270, 30, 50, CHALK, 0.9),
        ) +
        limb(
          [
            [318, 190, 15],
            [368, 162, 15],
          ],
          OCHRE,
        ) +
        limb(
          [
            [326, 208, 15],
            [378, 180, 15],
          ],
          OCHRE,
        ) +
        crow(70, 216, 1.1, 1) +
        crow(160, 184, 0.9, 1),
    ) +
    fineLines(
      stroke("M88 312Q104 290 126 304M158 284Q178 262 204 278M232 256Q256 234 284 250", 5, OCHRE) +
        stroke("M440 80 500 48M520 96 580 60", 5, HIDE) +
        stroke("M500 356q10-14 20 0t20 0M60 396q10-12 18 0t18 0", 8, RUST) +
        dots(
          [
            [470, 330],
            [540, 316],
            [580, 340],
            [480, 390],
            [300, 380],
            [200, 390],
            [360, 392],
            [560, 384],
          ],
          5,
          CLAY,
        ) +
        hand(550, 170, 0.5, 8, BLOOD),
    )
  );
};

export const TECHS = {
  "Fertility Rites": { seed: 295, draw: motherOfSprouts },
  "Animal Labor": { seed: 296, draw: oxAtTheSled },
  Plough: { seed: 297, draw: cuttingFurrow },
};
