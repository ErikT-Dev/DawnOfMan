import { ground } from "../background.mjs";
import { lined, painted } from "../figures.mjs";
import { woolly } from "../flock.mjs";
import {
  H,
  dots,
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
import { farHerd, fist, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, line, placed } from "../shapes.mjs";

const wallOverHill = () => {
  const spine = [
    [-20, 372, 1.3],
    [70, 352, 1.2],
    [160, 330, 1.08],
    [250, 300, 0.94],
    [318, 262, 0.8],
    [330, 220, 0.66],
    [286, 186, 0.55],
    [262, 156, 0.46],
    [300, 130, 0.38],
    [356, 112, 0.31],
    [410, 100, 0.25],
  ];
  const tones = [
    [CREAM, CHALK],
    ["#8d8073", BONE],
    [BONE, CHALK],
    [CLAY, STRAW],
    [CREAM, CHALK],
    ["#6d6157", BONE],
  ];
  const course = (level) => {
    const stones = [];
    for (let k = 0, along = (level % 2) * 0.24; along < spine.length - 1; k += 1) {
      const part = Math.floor(along);
      const [x, y, size] = spine[part].map(
        (value, axis) => value + (spine[part + 1][axis] - value) * (along - part),
      );
      const [colour, light] = tones[(k * 5 + level * 2) % 6];
      const [rx, ry] = [(23 + ((k * 7 + level * 3) % 4) * 4) * size, 16 * size];
      stones.push([
        y,
        shaded(
          oval(
            x,
            y - level * 29 * size,
            rx,
            ry,
            colour,
            `transform="rotate(${((k * 11 + level * 5) % 13) - 6} ${x} ${y - level * 29 * size})"`,
          ),
          spray(x - rx * 0.3, y - level * 29 * size - ry * 0.6, rx, ry, light, 0.9) +
            spray(x + rx * 0.4, y - level * 29 * size + ry, rx, ry * 0.7, SOOT, 0.6),
        ),
      ]);
      along +=
        (rx * 2.1) /
        Math.max(
          40,
          Math.hypot(spine[part + 1][0] - spine[part][0], spine[part + 1][1] - spine[part][1]),
        );
    }
    return stones;
  };
  const bed = limb(
    spine.map(([x, y, size]) => [x, y - 27 * size, 66 * size]),
    COAL,
  );
  const builder = inPose("kneeling", {
    at: [502, 304],
    size: 0.98,
    look: -1,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [48, -34],
        [92, -18],
      ],
      [
        [40, -24],
        [84, 2],
      ],
    ],
  });
  return (
    spray(300, 60, 320, 120, "#f0c080", 0.75) +
    hand(46, 48, 0.54, -10, BLOOD) +
    farHerd([
      ["stag", 128, 62, 0.24],
      ["stag", 170, 72, 0.18],
    ]) +
    pigment(
      patch(
        "M-10 252C80 170 200 104 330 88 440 78 540 120 610 190V420H-10Z",
        EARTH,
        spray(360, 100, 260, 70, CLAY, 0.8) + spray(300, 420, 340, 110, SOOT, 0.9),
      ) +
        bed +
        [2, 1, 0]
          .flatMap(course)
          .sort(([a], [b]) => a - b)
          .map(([, art]) => art)
          .join("") +
        woolly(130, 206, 0.44, 1, CREAM) +
        woolly(200, 176, 0.32, -1, CREAM) +
        builder.paint +
        shaded(oval(406, 306, 31, 22, RED_OCHRE), spray(398, 294, 28, 16, STRAW, 0.8)) +
        [
          [400, 392, 28, 15],
          [352, 396, 20, 12],
          [330, 340, 18, 12],
        ]
          .map(([x, y, rx, ry]) =>
            shaded(oval(x, y, rx, ry, "#8d8073"), spray(x - 8, y - 8, rx, ry, CHALK, 0.8)),
          )
          .join("") +
        limbs(
          [
            [
              [96, 262, 5],
              [116, 258, 13],
              [146, 262, 13],
              [168, 254, 10],
            ],
            [
              [96, 262, 7],
              [70, 272, 6],
              [50, 264, 3],
            ],
            [
              [116, 260, 5],
              [108, 276, 4],
            ],
            [
              [148, 262, 5],
              [156, 276, 4],
            ],
          ],
          BLOOD,
        ),
    ) +
    fineLines(
      builder.lines +
        strokes(
          [
            [60, 220, 2, -14],
            [250, 118, 2, -10],
            [410, 150, 2, -14],
            [470, 140, 2, -12],
            [530, 180, 2, -14],
            [400, 190, 2, -14],
            [560, 240, 2, -14],
            [390, 240, 2, -14],
            [500, 200, 2, -12],
            [580, 320, 2, -14],
            [320, 370, 2, -14],
          ],
          4,
          OCHRE,
        ) +
        strokes(
          [
            [402, 274, -4, -18],
            [384, 280, -12, -14],
            [420, 276, 6, -16],
          ],
          5,
          CREAM,
        ),
    )
  );
};

const giantStairs = () => {
  const steps = [
    [330, 40],
    [250, 124],
    [160, 212],
    [64, 304],
  ];
  const step = ([x, y], k) =>
    patch(
      `M${x} ${y}H620V${y + 100}H${x - 8}Z`,
      k % 2 === 0 ? CLAY : HIDE,
      spray(x + 60, y + 50, 190, 60, k % 2 === 0 ? OCHRE : CLAY, 0.9) +
        spray(520, y + 90, 260, 40, SOOT, 0.8),
    ) +
    patch(
      `M${x + 16} ${y - 20}H620V${y + 14}H${x - 8}Z`,
      CREAM,
      spray(x + 60, y - 20, 200, 20, CHALK, 1) + spray(560, y + 14, 160, 14, OCHRE, 0.7),
    );
  const crew = (x, y, look, skin, arms) =>
    inPose("standing", {
      at: [x, y],
      size: 0.38,
      look,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt: skin === COAL ? CREAM : COAL,
      hair: "short",
      arms,
    });
  const people = [
    crew(286, 74, 1, RUST, [
      [
        [36, -110],
        [34, -164],
      ],
      [
        [46, -100],
        [58, -150],
      ],
    ]),
    crew(200, 160, 1, RUST, [
      [
        [40, -60],
        [82, -70],
      ],
      [
        [40, -44],
        [82, -50],
      ],
    ]),
    crew(104, 336, -1, RUST, [
      [
        [-40, -50],
        [-78, -34],
      ],
      [
        [-30, -40],
        [-70, -20],
      ],
    ]),
  ];
  return (
    spray(130, 110, 220, 160, "#d8b088", 0.5) +
    hand(44, 48, 0.54, -10, BLOOD) +
    farHerd([["stag", 66, 150, 0.24]]) +
    pigment(
      patch(
        "M250-10C262 40 214 70 190 130 170 180 120 200 90 260 60 300 20 310-10 316V420H620V-10Z",
        SOOT,
        spray(200, 150, 200, 160, EARTH, 0.9),
      ) +
        steps.map(step).join("") +
        ground(400, EARTH) +
        limb(
          [
            [232, 108, 9],
            [266, 208, 9],
          ],
          BRIGHT,
        ) +
        limbs(
          [
            [
              [8, 394, 15],
              [150, 394, 15],
            ],
            [
              [150, 394, 14],
              [172, 380, 10],
            ],
          ],
          HIDE,
        ) +
        patch(
          "M0 312H70V384H0Z",
          CREAM,
          spray(16, 316, 50, 26, CHALK, 0.9) + spray(40, 390, 60, 30, CLAY, 0.8),
        ) +
        limb(
          [
            [306, 14, 7],
            [312, 46, 7],
          ],
          BRIGHT,
        ) +
        limb(
          [
            [294, 16, 15],
            [320, 6, 15],
          ],
          "#8d8073",
        ) +
        painted(people) +
        [
          [382, 40],
          [430, 40],
          [478, 40],
        ]
          .map(([x, y]) =>
            limb(
              [
                [x, y - 26, 16],
                [x, y + 10, 7],
              ],
              SOOT,
            ),
          )
          .join(""),
    ) +
    fineLines(
      lined(people) +
        strokes(
          [
            [360, 150, 0, 48],
            [470, 154, 0, 46],
            [280, 246, 0, 44],
            [420, 244, 0, 46],
            [540, 246, 0, 44],
            [200, 334, 0, 48],
            [340, 336, 0, 46],
            [480, 336, 0, 48],
            [400, 66, 0, 34],
            [520, 66, 0, 34],
          ],
          6,
          SOOT,
        ) +
        dots(
          [
            [330, 262],
            [392, 170],
            [250, 360],
            [430, 352],
            [540, 170],
            [500, 270],
            [396, 366],
            [590, 350],
          ],
          4.5,
          OCHRE,
        ) +
        dots(
          [
            [238, 226],
            [222, 214],
            [150, 250],
            [136, 262],
            [350, 60],
          ],
          5,
          CREAM,
        ),
    )
  );
};

const spiralUnderChisel = () => {
  const turns = Array.from({ length: 44 }, (unused, k) => {
    const angle = k * 0.42 + 1.25;
    const reach = 10 + k * 3.1;
    return [232 + reach * Math.cos(angle), 214 + reach * Math.sin(angle) * 0.96, 15];
  });
  const [tipX, tipY] = turns[43];
  const slab =
    "M52 66C150 30 300 36 408 54 424 150 414 270 404 366 290 392 150 386 60 372 38 270 40 160 52 66Z";
  const carver = fist({
    at: [tipX + 112, tipY - 100],
    size: 0.8,
    turn: 26,
    flip: -1,
    skin: RUST,
    light: STRAW,
    elbow: [-250, -30],
  });
  return (
    spray(260, 210, 330, 220, "#a8683c", 0.65) +
    farHerd([["stag", 500, 330, 0.26, -1]], CLAY, 0.6) +
    hand(560, 350, 0.5, 8, OCHRE) +
    pigment(
      patch(slab, BONE, spray(190, 100, 220, 120, CHALK, 1) + spray(260, 390, 260, 60, CLAY, 0.8)) +
        limb(turns, RED_OCHRE) +
        placed(
          tipX,
          tipY,
          1,
          48,
          patch("M-3 2 -19-34-17-96H17L19-34 3 2Z", "#8d8073", spray(-10, -60, 14, 60, CHALK, 1)) +
            limb(
              [
                [0, -92, 34],
                [0, -186, 38],
              ],
              OCHRE,
            ) +
            limb(
              [
                [-8, -96, 10],
                [-8, -186, 10],
              ],
              STRAW,
            ) +
            limbs(
              [
                [
                  [-17, -104, 9],
                  [17, -104, 9],
                ],
                [
                  [-18, -178, 9],
                  [18, -178, 9],
                ],
              ],
              BLOOD,
            ),
        ) +
        carver.paint +
        [
          [440, 300],
          [470, 268],
          [452, 372],
          [500, 392],
          [434, 238],
          [540, 262],
        ]
          .map(([x, y], k) =>
            patch(
              `M${x} ${y - 11}L${x + 14} ${y + 5} ${x - 9} ${y + 10}Z`,
              k % 2 === 0 ? CREAM : BONE,
            ),
          )
          .join(""),
    ) +
    fineLines(
      carver.lines +
        stroke(line(turns.map(([x, y]) => [x - 3, y - 4])), 3.4, SOOT) +
        strokes(
          [
            [tipX + 10, tipY + 16, 26, 14],
            [tipX - 2, tipY + 26, 14, 26],
            [tipX - 26, tipY - 14, -20, -22],
          ],
          6,
          CREAM,
        ) +
        dots(
          [
            [80, 92],
            [100, 86],
            [120, 82],
            [86, 350],
            [106, 354],
            [126, 357],
            [376, 340],
            [380, 318],
          ],
          5,
          CLAY,
        ),
    )
  );
};

export const TECHS = {
  "Dry Walling": { seed: 301, draw: wallOverHill },
  Quarry: { seed: 302, draw: giantStairs },
  "Carving Tool": { seed: 303, draw: spiralUnderChisel },
};
