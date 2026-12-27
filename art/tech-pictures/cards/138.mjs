import { lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { grazer } from "../flock.mjs";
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
import { farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const forkAndHeap = () => {
  const farmer = inPose("standing", {
    at: [338, 246],
    size: 0.96,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [44, -58],
        [90, -70],
      ],
      [
        [4, -36],
        [38, -20],
      ],
    ],
  });
  const sprout = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [0, 0, 8],
          [2, -26, 7],
          [0, -52, 6],
        ],
        EARTH,
      ) +
        limbs(
          [
            [
              [0, -22, 7],
              [-16, -36, 16],
              [-32, -40, 5],
            ],
            [
              [0, -30, 7],
              [17, -46, 16],
              [34, -48, 5],
            ],
            [
              [0, -50, 7],
              [-5, -66, 14],
              [2, -82, 4],
            ],
          ],
          SOOT,
        ),
    );
  return (
    spray(420, 140, 240, 170, "#f0c080", 0.8) +
    hand(302, 40, 0.46, 0, BLOOD) +
    farHerd([["stag", 230, 62, 0.22]]) +
    pigment(
      patch("M-10 374C150 362 440 366 610 376V420H-10Z", BLOOD) +
        grazer(108, 152, 1.5, -1, CREAM, {
          light: CHALK,
          shade: CLAY,
          far: CLAY,
          spot: HIDE,
          horns: SOOT,
        }) +
        patch(
          "M-10 392C6 330 30 296 62 282 70 250 108 236 134 248 170 244 190 268 196 292 232 312 254 350 262 392Z",
          SOOT,
          spray(100, 270, 90, 50, HIDE, 1) + spray(170, 330, 70, 40, HIDE, 0.8),
        ) +
        limb(
          [
            [336, 268, 10],
            [494, 140, 10],
          ],
          OCHRE,
        ) +
        limbs(
          [
            [
              [482, 122, 9],
              [510, 156, 9],
            ],
            [
              [482, 122, 8],
              [520, 92, 6],
            ],
            [
              [496, 138, 8],
              [534, 108, 6],
            ],
            [
              [510, 156, 8],
              [548, 126, 6],
            ],
          ],
          "#8d8073",
        ) +
        shaded(
          limbs(
            [
              [
                [500, 96, 38],
                [532, 96, 44],
                [548, 120, 32],
              ],
            ],
            SOOT,
          ),
          spray(518, 82, 34, 20, HIDE, 1),
        ) +
        farmer.paint +
        sprout(446, 382, 0.74) +
        sprout(504, 384, 0.92) +
        sprout(564, 384, 1.1),
    ) +
    fineLines(
      farmer.lines +
        strokes(
          [
            [60, 320, 22, -8],
            [100, 300, 20, 8],
            [130, 340, 24, -6],
            [70, 360, 22, 6],
            [170, 320, 18, 10],
            [190, 364, 24, -4],
            [110, 276, 18, -4],
            [30, 366, 18, 6],
          ],
          5,
          OCHRE,
        ) +
        [
          [210, 236],
          [236, 258],
          [198, 212],
          [250, 226],
        ]
          .map(
            ([x, y]) =>
              oval(x, y, 5, 4, COAL) +
              strokes(
                [
                  [x - 2, y - 3, -6, -7],
                  [x + 2, y - 3, 6, -7],
                ],
                3,
                CREAM,
              ),
          )
          .join("") +
        dots(
          [
            [560, 160],
            [540, 176],
            [576, 188],
          ],
          5,
          SOOT,
        ) +
        stroke("M60 262q-10-14 0-26t0-24M160 236q-10-14 0-26", 5, CREAM),
    )
  );
};

const ringedHill = () => {
  const steps = [
    [610, 330, OCHRE, STRAW, SOOT],
    [520, 274, HIDE, CLAY, STRAW],
    [430, 220, BRIGHT, STRAW, SOOT],
    [342, 168, BLOOD, RUST, STRAW],
    [254, 118, OCHRE, CHALK, SOOT],
    [166, 70, HIDE, CLAY, STRAW],
  ];
  const digger = (x, y, look, pelt) =>
    inPose("standing", {
      at: [x, y],
      size: 0.42,
      look,
      skin: COAL,
      light: HIDE,
      pelt,
      hair: "short",
      chest: [24, -72],
      head: [56, -128],
      arms: [
        [
          [60, -40],
          [84, -8],
        ],
        [
          [50, -30],
          [76, 2],
        ],
      ],
    });
  const diggers = [
    digger(100, 246, 1, OCHRE),
    digger(474, 304, -1, CREAM),
    digger(296, 132, -1, CREAM),
  ];
  const tool = (x, y, look) =>
    limb(
      [
        [x + look * 6, y - 26, 6],
        [x + look * 54, y + 40, 6],
      ],
      HIDE,
    ) +
    limb(
      [
        [x + look * 54, y + 42, 11],
        [x + look * 40, y + 54, 7],
      ],
      "#6d6157",
    );
  const plants = (wide, top, colour) =>
    strokes(
      Array.from({ length: Math.round(wide / 28) }, (unused, k) => {
        const across = -0.86 + (1.72 * k) / (Math.round(wide / 28) - 1);
        return [
          90 + across * wide * 0.76,
          440 - (440 - top) * Math.sqrt(1 - across * across * 0.94) + 23,
          0,
          -11,
        ];
      }),
      6,
      colour,
    );
  return (
    spray(480, 90, 200, 130, "#f0dcae", 0.7) +
    hand(560, 50, 0.5, 10, BLOOD) +
    farHerd([["stag", 446, 60, 0.24, -1]]) +
    pigment(
      steps
        .map(([wide, top, colour, light]) => {
          const half = wide * 0.84;
          const hill = (drop) =>
            `M${90 - half} ${440 + drop}C${90 - half} ${top + drop + 20} ${90 - half * 0.56} ${top + drop} 90 ${top + drop}S${90 + half} ${top + drop + 20} ${90 + half} ${440 + drop}Z`;
          return {
            top,
            art:
              patch(hill(0), CREAM, spray(130, top + 4, half, 20, CHALK, 1)) +
              patch(hill(11), colour, spray(130, top + 20, half * 0.8, 30, light, 1)),
          };
        })
        .sort((a, b) => a.top - b.top)
        .map(({ art }) => art)
        .join("") +
        [
          [430, 130, 1],
          [512, 176, 1.2],
          [566, 118, 0.9],
        ]
          .map(([x, y, size]) =>
            placed(
              x,
              y,
              size,
              0,
              patch("M-18-22H18L26 22H-26Z", HIDE, spray(-8, 0, 16, 24, CLAY, 1)) +
                shaded(oval(0, -22, 19, 8, STRAW)),
            ),
          )
          .join("") +
        painted(diggers) +
        tool(100, 232, 1) +
        tool(474, 290, -1) +
        tool(296, 118, -1),
    ) +
    fineLines(
      lined(diggers) + steps.map(([wide, top, , , mark]) => plants(wide, top, mark)).join(""),
    )
  );
};

const fireThroughTheTrees = () => {
  const tree = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      limbs(
        [
          [
            [0, 60, 17],
            [2, 10, 14],
            [-20, -22, 9],
          ],
          [
            [2, 14, 11],
            [24, -20, 8],
          ],
        ],
        SOOT,
      ) +
        [
          [-28, -26, 27],
          [2, -46, 31],
          [31, -24, 26],
          [2, -16, 24],
        ]
          .map(([dx, dy, r]) =>
            shaded(
              oval(dx, dy, r, r * 0.86, colour),
              spray(dx - 8, dy - 10, r, r * 0.8, light, 0.9),
            ),
          )
          .join(""),
    );
  const trunk = (x, y, h) =>
    patch(
      `M${x - 15} ${y}L${x - 11} ${y - h}L${x - 3} ${y - h + 12}L${x + 4} ${y - h - 8}L${x + 12} ${y - h + 6}L${x + 15} ${y}Z`,
      "#6d6157",
      spray(x - 4, y - h * 0.5, 9, h * 0.5, RED_OCHRE, 1),
    );
  const burner = inPose("standing", {
    at: [474, 296],
    size: 0.62,
    look: -1,
    skin: STRAW,
    light: CHALK,
    pelt: BLOOD,
    hair: "bun",
    arms: [
      [
        [24, -40],
        [40, -10],
      ],
      [
        [40, -70],
        [78, -92],
      ],
    ],
  });
  return (
    pigment(
      patch(
        "M-10-10H610V60C480 120 330 200 210 300 160 344 120 390 100 420H-10Z",
        HIDE,
        spray(180, 100, 260, 130, CLAY, 0.8),
      ) +
        tree(62, 78, 1, OCHRE, STRAW) +
        tree(164, 62, 1.05, CLAY, STRAW) +
        tree(270, 58, 1, BRIGHT, STRAW) +
        tree(376, 48, 0.92, CLAY, STRAW) +
        tree(112, 172, 1.1, BRIGHT, STRAW) +
        tree(220, 150, 1.05, OCHRE, STRAW) +
        tree(40, 270, 1.15, CLAY, STRAW) +
        patch(
          "M610 80C480 140 340 214 230 310 180 354 140 390 124 420H610Z",
          COAL,
          spray(420, 300, 200, 90, EARTH, 0.7),
        ) +
        [
          [78, 418, 1.02],
          [140, 372, 1],
          [204, 320, 0.98],
          [272, 268, 0.94],
          [340, 224, 0.88],
          [406, 186, 0.8],
          [468, 152, 0.72],
          [526, 122, 0.64],
          [580, 94, 0.56],
        ]
          .map(([x, y, size]) => blaze(x, y, size))
          .join("") +
        trunk(286, 386, 48) +
        trunk(362, 336, 42) +
        trunk(378, 400, 52) +
        trunk(556, 250, 38) +
        trunk(566, 384, 54) +
        trunk(452, 238, 34) +
        burner.paint +
        limb(
          [
            [438, 252, 8],
            [410, 222, 9],
          ],
          OCHRE,
        ),
    ) +
    fineLines(
      burner.lines +
        dots(
          [
            [300, 170],
            [240, 214],
            [360, 130],
            [180, 250],
            [420, 100],
            [480, 70],
            [540, 44],
            [330, 300],
            [240, 372],
            [430, 300],
            [520, 200],
            [320, 350],
            [500, 390],
            [430, 370],
          ],
          5,
          STRAW,
        ) +
        strokes(
          [
            [250, 400, 30, -4],
            [410, 350, 26, 4],
            [500, 210, 26, -6],
            [520, 330, 24, 6],
          ],
          5,
          "#6d6157",
        ),
    )
  );
};

export const TECHS = {
  Fertilizer: { seed: 413, draw: forkAndHeap },
  "Altering Land": { seed: 414, draw: ringedHill },
  "Slash-and-Burn": { seed: 415, draw: fireThroughTheTrees },
};
