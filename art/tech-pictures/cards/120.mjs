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
  EARTH,
  HIDE,
  OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, patch, planted, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, shape, within } from "../shapes.mjs";
import { STANDING, posed } from "../small_parts.mjs";

const ditches = () => {
  const plots = [
    [
      [14, 14],
      [84, 12],
      [74, 78],
      [80, 134],
      [44, 128],
      [14, 108],
    ],
    [
      [118, 14],
      [276, 12],
      [280, 90],
      [274, 180],
      [214, 146],
      [116, 142],
      [104, 92],
    ],
    [
      [14, 164],
      [108, 192],
      [206, 196],
      [274, 238],
      [272, 300],
      [212, 262],
      [120, 272],
      [14, 254],
    ],
    [
      [14, 306],
      [120, 326],
      [194, 318],
      [168, 354],
      [164, 396],
      [14, 398],
    ],
    [
      [218, 334],
      [240, 324],
      [268, 350],
      [270, 398],
      [206, 398],
    ],
  ];
  const paints = [
    [OCHRE, RUST, BRIGHT, BLOOD, OCHRE],
    [BLOOD, OCHRE, STRAW, RUST, BRIGHT],
  ];
  const seeds = [COAL, CREAM, SOOT, STRAW, BLOOD];
  const sides = paints.flatMap((colours, side) =>
    plots.map((points, k) => ({
      area: shape(points.map(([x, y]) => [side === 0 ? x : 600 - x, y + side * (k % 2) * 5])),
      colour: colours[k],
      green: seeds[(k + side) % seeds.length] === colours[k] ? COAL : seeds[(k + side) % 5],
      seed: 31 + k * 7 + side * 50,
    })),
  );
  const half = [
    [
      [300, 338, 34],
      [222, 292, 28],
      [118, 300, 21],
      [-14, 280, 14],
    ],
    [
      [299, 226, 30],
      [212, 172, 24],
      [108, 166, 17],
      [-14, 134, 11],
    ],
    [
      [220, 292, 20],
      [190, 346, 14],
      [184, 424, 9],
    ],
    [
      [112, 166, 15],
      [90, 84, 12],
      [100, -14, 7],
    ],
  ];
  const branches = [
    [
      [300, 424, 46],
      [302, 330, 42],
      [297, 246, 36],
      [303, 160, 27],
      [299, 60, 18],
      [301, -14, 13],
    ],
    ...half,
    ...half.map((points) => points.map(([x, y, width]) => [600 - x, y, width])),
  ];
  const digger = (x, y, size, look, skin, pelt) =>
    posed({
      at: [x, y],
      size,
      look,
      skin,
      pelt,
      chest: [14, -26],
      head: [28, -42],
      legs: STANDING.legs,
      arms: [
        [
          [30, -14],
          [36, 6],
        ],
        [
          [24, -8],
          [40, 0],
        ],
      ],
    }) +
    stroke(
      `M${x + 24 * look * size} ${y - 30 * size}L${x + 48 * look * size} ${y + 38 * size}`,
      6,
      SOOT,
    );
  return (
    spray(300, 200, 330, 220, "#f3e6cc", 0.6) +
    pigment(
      patch("M4 6H596V402H4Z", HIDE, spray(300, 200, 330, 230, CLAY, 0.5)) +
        sides
          .map(({ area, colour }) => patch(area, colour, spray(300, 200, 330, 230, CREAM, 0.28)))
          .join("") +
        shaded(limbs(branches, CREAM), spray(300, 210, 60, 260, BONE, 0.9)),
    ) +
    fineLines(
      sides
        .map(({ area, green, seed }) => planted(fill(area, COAL), seed, 260, [green], [2, -12]))
        .join("") +
        within(
          limbs(branches, COAL),
          ripples(
            Array.from({ length: 34 }, (unused, k) => [(k % 2) * 20 - 14, 8 + k * 12, 23, 8]),
            2,
            CLAY,
          ),
        ) +
        stroke("M264 398 264 344M336 398 336 344", 10, COAL) +
        stroke("M262 362 338 360M262 376 338 375", 8, BLOOD),
    ) +
    pigment(digger(150, 230, 1.15, 1, COAL, CREAM) + digger(196, 84, 1.15, -1, COAL, STRAW)) +
    fineLines(
      stroke("M476 240C484 222 470 206 480 192 486 184 494 186 496 190L514 194", 6, COAL) +
        fill("M440 250C448 232 474 228 484 240 484 256 462 264 440 262L424 268Z", COAL) +
        stroke("M462 260 460 288M472 258 474 286", 3.4, COAL),
    ) +
    hand(48, 62, 0.5, -10, CREAM) +
    hand(552, 356, 0.5, 12, BLOOD)
  );
};

const twoTippedBuckets = () => {
  const carrier = inPose("front", {
    at: [300, 238],
    size: 1.08,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [-62, -62],
        [-82, -110],
      ],
      [
        [62, -62],
        [82, -110],
      ],
    ],
  });
  const both = (art) => art + placed(600, 0, 1, 0, art, -1);
  const bucket = placed(
    98,
    200,
    1,
    -34,
    patch(
      "M-46-42H46L34 48H-34Z",
      HIDE,
      spray(-18, -20, 40, 50, CLAY, 1) + spray(24, 40, 40, 40, SOOT, 0.8),
    ) +
      shaded(oval(0, -42, 46, 13, CREAM), spray(0, -42, 30, 8, CHALK, 1)) +
      stroke("M-42-14Q0-4 42-14M-37 20Q0 30 37 20", 7, OCHRE),
  );
  const seedling = (x) =>
    limb(
      [
        [x, 374, 7],
        [x + 3, 340, 6],
      ],
      HIDE,
    ) +
    limbs(
      [
        [
          [x, 352, 6],
          [x - 18, 346, 21],
          [x - 34, 338, 4],
        ],
        [
          [x, 344, 6],
          [x + 18, 338, 21],
          [x + 34, 326, 4],
        ],
        [
          [x + 2, 336, 6],
          [x - 2, 316, 19],
          [x - 10, 298, 4],
        ],
      ],
      BRIGHT,
    );
  return (
    spray(300, 140, 260, 180, "#f0c080", 0.75) +
    farHerd([
      ["stag", 190, 250, 0.2],
      ["stag", 420, 250, 0.2, -1],
    ]) +
    pigment(
      patch("M-10 358C150 350 440 350 610 360V420H-10Z", SOOT) +
        bulk(
          [
            [
              [48, 106, 16],
              [170, 110, 22],
              [300, 122, 26],
              [430, 110, 22],
              [552, 106, 16],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: HIDE },
        ) +
        both(
          stroke("M62 108 70 178M62 108 128 146", 5, SOOT) +
            patch(
              "M56 190C24 200 12 250 10 368 26 378 50 376 60 368 54 300 60 240 74 206Z",
              CHALK,
              spray(56, 330, 24, 80, CLAY, 0.7),
            ) +
            bucket +
            shaded(oval(38, 376, 60, 11, CREAM), spray(38, 384, 50, 8, CLAY, 0.8)),
        ) +
        [134, 216, 384, 466].map(seedling).join("") +
        carrier.paint,
    ) +
    fineLines(
      carrier.lines +
        both(
          stroke("M30 230Q22 290 26 350M46 230Q38 290 42 340", 4, CLAY) +
            dots(
              [
                [86, 300],
                [82, 330],
                [-4, 320],
                [92, 270],
                [76, 354],
              ],
              5,
              CHALK,
            ),
        ) +
        dots(
          [
            [120, 392],
            [200, 396],
            [300, 398],
            [400, 396],
            [480, 392],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const wellWithRoller = () => {
  const drawer = inPose("standing", {
    at: [560, 252],
    size: 0.96,
    look: -1,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [30, -72],
        [56, -96],
      ],
      [
        [36, -66],
        [60, -92],
      ],
    ],
  });
  const child = inPose("standing", {
    at: [66, 322],
    size: 0.5,
    skin: OCHRE,
    light: CHALK,
    pelt: BLOOD,
    hair: "short",
    arms: [
      [
        [34, -62],
        [66, -66],
      ],
      [
        [36, -54],
        [66, -56],
      ],
    ],
  });
  const blocks = [
    [190, 306, 34, 20],
    [262, 316, 38, 21],
    [340, 316, 38, 21],
    [408, 304, 32, 20],
    [222, 352, 38, 21],
    [300, 360, 38, 21],
    [380, 350, 38, 21],
    [196, 392, 34, 18],
    [264, 402, 34, 18],
    [340, 402, 36, 18],
    [404, 390, 28, 18],
  ];
  return (
    spray(300, 160, 300, 180, "#b0784a", 0.65) +
    hand(48, 46, 0.52, -10, OCHRE) +
    farHerd([["stag", 70, 196, 0.24]], CLAY, 0.6) +
    pigment(
      patch("M-10 376C150 366 440 368 610 378V420H-10Z", SOOT) +
        patch("M160 262H440L432 412H168Z", EARTH) +
        blocks
          .map(([x, y, rx, ry], k) =>
            shaded(
              oval(x, y, rx, ry, ["#a89c8c", CREAM, "#8d8073", BONE][k % 4]),
              spray(x - 8, y - 9, rx, ry * 0.8, CHALK, 0.9) +
                spray(x + 6, y + 16, rx, ry * 0.7, HIDE, 0.8),
            ),
          )
          .join("") +
        shaded(
          oval(300, 262, 150, 36, BONE),
          spray(240, 244, 110, 24, CHALK, 1) + spray(400, 286, 90, 20, "#6d6157", 0.9),
        ) +
        oval(300, 262, 116, 24, COAL) +
        limbs(
          [
            [
              [176, 262, 23],
              [176, 62, 23],
            ],
            [
              [424, 262, 23],
              [424, 62, 23],
            ],
          ],
          HIDE,
        ) +
        limbs(
          [
            [
              [170, 250, 7],
              [170, 70, 7],
            ],
            [
              [418, 250, 7],
              [418, 70, 7],
            ],
          ],
          CLAY,
        ) +
        patch(
          "M116 74C180 46 250 16 300-6 350 16 420 46 484 74 360 86 240 86 116 74Z",
          BLOOD,
          spray(240, 40, 110, 40, RUST, 1),
        ) +
        bulk(
          [
            [
              [172, 114, 25],
              [430, 114, 25],
            ],
          ],
          OCHRE,
          { light: CHALK, shade: HIDE },
        ) +
        stroke("M436 114H474V152H500", 11, "#8d8073") +
        limbs(
          [
            [
              [288, 114, 31],
              [312, 114, 31],
            ],
          ],
          CREAM,
        ) +
        limb(
          [
            [302, 126, 7],
            [302, 176, 7],
          ],
          CREAM,
        ) +
        patch(
          "M262 192H342L330 258H274Z",
          HIDE,
          spray(284, 206, 30, 40, CLAY, 1) + spray(330, 250, 30, 30, SOOT, 0.8),
        ) +
        shaded(oval(302, 192, 40, 11, CHALK), spray(310, 196, 30, 6, CLAY, 0.7)) +
        drawer.paint +
        child.paint,
    ) +
    fineLines(
      drawer.lines +
        child.lines +
        stroke("M266 190Q302 150 338 190", 5, "#a89c8c") +
        stroke("M266 212Q302 222 338 212M271 238Q302 248 333 238", 5, OCHRE) +
        stroke("M284 102 292 126M298 102 306 126M312 102 320 126", 4, HIDE) +
        dots(
          [
            [280, 268],
            [322, 272],
            [300, 276],
            [262, 200],
            [350, 214],
          ],
          5,
          CHALK,
        ) +
        strokes(
          [
            [160, 62, -8, 10],
            [216, 44, -8, 12],
            [262, 26, -6, 14],
            [340, 26, 6, 14],
            [386, 44, 8, 12],
            [440, 62, 8, 10],
          ],
          6,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Irrigation: { seed: 359, draw: ditches },
  Watering: { seed: 360, draw: twoTippedBuckets },
  "Water Well": { seed: 361, draw: wellWithRoller },
};
