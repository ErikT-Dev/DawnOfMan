import { lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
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
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bandsOn, bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const burningStone = () => {
  const fleeing = [
    [392, 338, 0.44, OCHRE],
    [462, 332, 0.5, BLOOD],
    [540, 334, 0.46, CREAM],
  ].map(([x, y, size, pelt]) =>
    inPose("running", {
      at: [x, y],
      size,
      skin: RUST,
      light: STRAW,
      pelt,
      hair: "long",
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
  const trail = (spread, colour) =>
    patch(
      `M${206 - spread * 0.62} ${206 - spread * 0.7}C300 ${120 - spread * 0.7} 420 ${20 - spread} ${520 - spread} -20H640V${20 + spread * 0.9}C520 ${110 + spread * 0.8} 380 ${200 + spread * 0.7} ${206 + spread * 0.62} ${230 + spread * 0.7}Z`,
      colour,
    );
  return (
    spray(210, 230, 260, 190, "#a4341a", 0.75) +
    hand(46, 48, 0.52, -10, OCHRE) +
    farHerd([["stag", 542, 214, 0.22, -1]], CLAY, 0.6) +
    pigment(
      patch("M-10 356C150 344 440 350 610 354V420H-10Z", SOOT) +
        shaded(
          trail(74, BLOOD),
          `<g filter="url(#melt)">${trail(40, BRIGHT)}${trail(4, CREAM)}</g>`,
        ) +
        patch(
          "M100 238C96 184 140 146 192 150 246 154 274 196 268 246 260 296 220 318 176 312 130 306 104 280 100 238Z",
          COAL,
          spray(230, 180, 60, 50, RUST, 0.95) + spray(150, 210, 60, 60, "#6d6157", 0.9),
        ) +
        [
          [152, 218, 20, 17],
          [206, 254, 24, 20],
          [198, 192, 13, 11],
          [150, 272, 14, 11],
        ]
          .map(([x, y, rx, ry]) =>
            shaded(oval(x, y, rx, ry, SOOT), spray(x + 5, y + 7, rx, ry, "#8d8073", 0.8)),
          )
          .join("") +
        shaded(oval(158, 382, 116, 17, BLOOD), spray(158, 382, 80, 11, STRAW, 0.9)) +
        painted(fleeing),
    ) +
    fineLines(
      lined(fleeing) +
        strokes(
          [
            [92, 300, -26, 22],
            [70, 262, -34, 12],
            [120, 326, -14, 24],
            [160, 334, 0, 26],
            [204, 332, 12, 24],
          ],
          7,
          OCHRE,
        ) +
        dots(
          [
            [44, 300],
            [60, 326],
            [90, 346],
            [240, 344],
            [270, 320],
            [34, 236],
          ],
          5,
          STRAW,
        ) +
        dots(
          [
            [150, 50],
            [96, 96],
            [220, 80],
            [270, 40],
            [60, 150],
            [330, 30],
            [470, 160],
            [560, 120],
            [430, 240],
            [580, 260],
            [340, 250],
            [400, 270],
          ],
          5,
          CHALK,
        ) +
        stroke("M300 150 420 66M330 160 470 60M296 180 360 140", 5, RUST),
    )
  );
};

const smithyFront = () => {
  const iron = "#8d8073";
  const horse = [
    [
      [640, 250, 100],
      [580, 244, 92],
    ],
    [
      [584, 232, 66],
      [552, 180, 48],
      [534, 152, 42],
    ],
    [
      [532, 150, 40],
      [508, 176, 31],
      [492, 200, 28],
    ],
    [
      [576, 270, 44],
      [566, 330, 22],
      [568, 384, 18],
    ],
  ];
  return (
    spray(280, 200, 320, 200, "#c2662f", 0.6) +
    hand(560, 50, 0.52, 8, OCHRE) +
    pigment(
      patch("M-10 380C150 372 440 374 610 382V420H-10Z", SOOT) +
        patch(
          "M34 112H456V388H34Z",
          CREAM,
          spray(140, 150, 200, 90, CHALK, 1) + spray(240, 396, 260, 60, CLAY, 0.8),
        ) +
        patch(
          "M-4 122C20 80 46 42 70 14H420C446 42 472 80 494 122 340 112 150 112-4 122Z",
          COAL,
          spray(240, 20, 210, 34, HIDE, 1),
        ) +
        patch(
          "M296 388V250C300 190 412 190 416 250V388Z",
          BLOOD,
          spray(356, 330, 70, 110, BRIGHT, 1) + spray(356, 330, 34, 40, CREAM, 1),
        ) +
        patch(
          "M316 318H398C392 334 380 340 372 342L376 366H390V384H324V366H338L342 342C330 340 320 334 316 318Z",
          COAL,
        ) +
        limb(
          [
            [324, 311, 11],
            [388, 311, 11],
          ],
          CHALK,
        ) +
        limbs(
          [
            [
              [56, 150, 11],
              [272, 150, 11],
            ],
            [
              [56, 262, 11],
              [272, 262, 11],
            ],
          ],
          HIDE,
        ) +
        limb(
          [
            [90, 154, 13],
            [86, 222, 13],
          ],
          CLAY,
        ) +
        patch(
          "M54 206C70 200 104 202 122 210L120 240C102 234 72 234 52 238Z",
          iron,
          spray(74, 208, 30, 12, CHALK, 1) + spray(90, 242, 40, 12, SOOT, 0.7),
        ) +
        limb(
          [
            [158, 154, 13],
            [162, 226, 13],
          ],
          CLAY,
        ) +
        patch(
          "M158 200C180 196 198 184 206 180 214 206 212 228 204 248 190 238 176 232 160 230Z",
          iron,
          spray(190, 196, 24, 20, CHALK, 1),
        ) +
        limbs(
          [
            [
              [238, 154, 9],
              [236, 196, 10],
              [222, 216, 10],
              [226, 240, 8],
            ],
            [
              [250, 154, 9],
              [246, 196, 10],
              [262, 216, 10],
              [256, 240, 8],
            ],
          ],
          SOOT,
        ) +
        limb(
          [
            [104, 266, 9],
            [104, 286, 16],
            [84, 318, 17],
            [70, 350, 7],
          ],
          iron,
        ) +
        limb(
          [
            [158, 268, 16],
            [158, 300, 17],
          ],
          BLOOD,
        ) +
        patch("M142 300H174L170 344 158 364 146 344Z", iron, spray(152, 316, 10, 34, CHALK, 1)) +
        limb(
          [
            [236, 268, 11],
            [234, 322, 12],
          ],
          CLAY,
        ) +
        shaded(oval(234, 334, 27, 21, iron), spray(226, 324, 22, 14, CHALK, 1)) +
        oval(236, 336, 15, 10, SOOT) +
        limb(
          [
            [610, 280, 34],
            [606, 384, 16],
          ],
          SOOT,
        ) +
        bulk(horse, OCHRE, { light: CHALK, shade: HIDE }) +
        limbs(
          [
            [
              [540, 136, 13],
              [540, 112, 5],
            ],
            [
              [524, 140, 13],
              [518, 116, 5],
            ],
          ],
          OCHRE,
        ) +
        limb(
          [
            [540, 132, 18],
            [570, 160, 24],
            [604, 204, 20],
          ],
          COAL,
        ),
    ) +
    fineLines(
      strokes(
        [
          [110, 30, -14, 74],
          [180, 26, -8, 80],
          [246, 26, 0, 80],
          [312, 26, 8, 80],
          [380, 30, 14, 74],
        ],
        6,
        CLAY,
      ) +
        strokes(
          [
            [336, 294, -16, -20],
            [356, 290, 0, -28],
            [376, 294, 16, -20],
            [330, 304, -18, -6],
            [384, 304, 16, -6],
          ],
          6,
          CHALK,
        ) +
        oval(526, 160, 5, 4.6, CREAM) +
        dots([[525, 160]], 2.8, COAL) +
        dots([[488, 202]], 3, COAL) +
        dots(
          [
            [322, 250],
            [390, 248],
            [356, 232],
            [340, 262],
            [376, 266],
          ],
          4,
          STRAW,
        ) +
        bandsOn(
          [
            [566, 336, 0, 9],
            [567, 350, 0, 9],
          ],
          5,
          CREAM,
        ),
    )
  );
};

const coalsBetweenBellows = () => {
  const bag = (look) =>
    placed(
      300,
      0,
      1,
      0,
      bulk(
        [
          [
            [-330, 300, 90],
            [-270, 300, 118],
            [-216, 304, 76],
          ],
        ],
        HIDE,
        { light: CLAY, shade: SOOT },
      ) +
        bulk(
          [
            [
              [-214, 304, 34],
              [-170, 300, 24],
              [-128, 292, 20],
            ],
          ],
          "#6d6157",
          { light: CHALK },
        ) +
        limb(
          [
            [-206, 270, 14],
            [-200, 338, 14],
          ],
          BLOOD,
        ),
      look,
    );
  const pleats = (look) =>
    placed(
      300,
      0,
      1,
      0,
      stroke(
        "M-296 250Q-284 302-296 352M-270 246Q-256 302-270 356M-244 254Q-232 302-244 350",
        6,
        OCHRE,
      ),
      look,
    );
  const coal = Array.from({ length: 34 }, (unused, k) => {
    const [x, y] = [
      146 + ((k * 83) % 308),
      262 + ((k * 29) % 44) - Math.sin((((k * 83) % 308) / 308) * Math.PI) * 26,
    ];
    return [
      y,
      shaded(
        oval(x, y, 23, 17, [COAL, BLOOD, SOOT, COAL, RED_OCHRE][k % 5]),
        spray(x - 5, y - 7, 18, 11, k % 5 === 4 ? STRAW : k % 5 === 1 ? RUST : HIDE, 0.9),
      ),
    ];
  })
    .sort(([a], [b]) => a - b)
    .map(([, art]) => art)
    .join("");
  return (
    spray(300, 190, 260, 170, "#c2562f", 0.6) +
    hand(48, 48, 0.54, -10, BLOOD) +
    farHerd([
      ["stag", 124, 70, 0.26],
      ["stag", 500, 70, 0.26, -1],
    ]) +
    pigment(
      patch("M-10 392H610V420H-10Z", EARTH) +
        bag(1) +
        bag(-1) +
        shaded(oval(300, 262, 176, 46, BLOOD), spray(300, 260, 140, 40, BRIGHT, 0.9)),
    ) +
    blaze(208, 258, 0.92) +
    blaze(392, 258, 0.92) +
    blaze(256, 256, 0.66) +
    blaze(348, 256, 0.66) +
    pigment(
      limb(
        [
          [300, -20, 40],
          [300, 50, 40],
        ],
        EARTH,
      ) +
        limb(
          [
            [291, -10, 11],
            [291, 46, 11],
          ],
          CLAY,
        ) +
        limb(
          [
            [262, 62, 20],
            [338, 62, 20],
          ],
          SOOT,
        ) +
        patch("M276 70H324V170H276Z", "#6d6157", spray(288, 100, 16, 60, CHALK, 0.9)) +
        patch(
          "M276 150H324V262L300 296 276 262Z",
          BRIGHT,
          spray(300, 150, 40, 24, RED_OCHRE, 1) + spray(300, 230, 20, 60, CHALK, 1),
        ) +
        coal +
        patch(
          "M112 300C220 322 380 322 488 300 484 344 470 374 454 398H146C130 374 116 344 112 300Z",
          "#8d8073",
          spray(200, 320, 130, 30, CHALK, 0.8) + spray(300, 404, 200, 40, SOOT, 0.9),
        ),
    ) +
    fineLines(
      pleats(1) +
        pleats(-1) +
        dots(
          [
            [160, 340],
            [210, 350],
            [270, 344],
            [340, 352],
            [400, 342],
            [440, 350],
            [240, 376],
            [320, 378],
            [380, 374],
          ],
          5,
          SOOT,
        ) +
        dots(
          [
            [230, 130],
            [370, 126],
            [246, 96],
            [356, 92],
            [200, 150],
            [404, 146],
            [220, 70],
            [384, 70],
          ],
          5,
          BLOOD,
        ) +
        strokes(
          [
            [250, 160, -14, -20],
            [350, 160, 14, -20],
            [180, 170, -14, -16],
            [420, 170, 14, -16],
          ],
          6,
          BRIGHT,
        ),
    )
  );
};

export const TECHS = {
  "Meteoric Iron": { seed: 337, draw: burningStone },
  Smithy: { seed: 338, draw: smithyFront },
  Forge: { seed: 339, draw: coalsBetweenBellows },
};
