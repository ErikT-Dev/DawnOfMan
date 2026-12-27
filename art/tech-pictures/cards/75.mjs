import { ground } from "../background.mjs";
import { face, lined, openHand, painted } from "../figures.mjs";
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
import { bulk, mirrored, patch } from "../patches.mjs";
import { around, limb, limbs } from "../shapes.mjs";
import { inked, posed } from "../small_parts.mjs";

const rainOfBlessing = () => {
  const skin = "#f0c890";
  const hands = [
    openHand({
      at: [196, 92],
      size: 1,
      turn: 172,
      flip: -1,
      skin,
      light: "#fff0d0",
      mark: "#8c2a17",
    }),
    openHand({ at: [404, 92], size: 1, turn: -172, skin, light: "#fff0d0", mark: "#8c2a17" }),
  ];
  const bowed = (x, look, colour, cloak) => ({
    x,
    cloak,
    ...face({
      at: [x, 338],
      size: 1.05,
      look,
      turn: 42 * look,
      skin: colour,
      light: "#e08a50",
      hair: "bun",
    }),
  });
  const heads = [
    bowed(118, 1, "#7a2414", "#17100c"),
    bowed(300, 1, "#17100c", "#c2401c"),
    bowed(482, -1, "#7a2414", "#17100c"),
  ];
  const drops = Array.from({ length: 39 }, (unused, k) => [
    66 + (k % 13) * 39 + (Math.floor(k / 13) % 2) * 18,
    236 + Math.floor(k / 13) * 27 + ((k * 7) % 5) * 3,
  ]);
  return (
    spray(300, 170, 300, 190, "#5a2414", 0.75) +
    spray(300, 130, 150, 120, "#f8d890", 0.75) +
    pigment(
      heads
        .map(({ x, cloak }) =>
          inked(
            `M${x - 84} 420C${x - 84} 366 ${x - 40} 338 ${x} 338S${x + 84} 366 ${x + 84} 420Z`,
            cloak,
            spray(x, 360, 50, 30, "#e8a050", 0.4),
            5,
          ),
        )
        .join("") +
        painted(heads) +
        painted(hands),
    ) +
    fineLines(
      lined(heads) +
        lined(hands) +
        dots(drops, 7, "#f8e070") +
        dots(
          drops.filter((unused, k) => k % 3 === 0),
          7,
          "#fff8e8",
        ) +
        stroke("M300 30V74M264 40 276 80M336 40 324 80", 6, "#f8e070"),
    )
  );
};

const ramOnTheSlab = () => {
  const priest = face({
    at: [500, 116],
    size: 1.5,
    look: -1,
    skin: RUST,
    light: STRAW,
    hair: "short",
    mark: CHALK,
  });
  const fleece = [
    [
      [176, 186, 84],
      [260, 172, 110],
      [350, 178, 104],
      [396, 200, 70],
    ],
  ];
  const flower = ([x, y], k) =>
    around(6, x, y, 12, 12)
      .map(([px, py]) => oval(px, py, 8, 8, k % 2 ? RED_OCHRE : OCHRE))
      .join("") + oval(x, y, 7, 7, k % 2 ? CREAM : COAL);
  const garland = [
    [232, 116],
    [250, 142],
    [256, 172],
    [250, 202],
    [234, 228],
  ];
  return (
    spray(270, 180, 310, 200, "#b8864e", 0.75) +
    hand(48, 56, 0.58, -10, OCHRE) +
    pigment(
      patch(
        "M420 420C400 300 420 200 446 140 450 60 500 30 548 50 600 80 620 200 612 420Z",
        BLOOD,
        spray(470, 260, 50, 150, RED_OCHRE, 0.9) + spray(590, 260, 60, 200, COAL, 0.85),
      ) +
        patch(
          "M446 142C444 76 490 50 532 66 560 86 556 130 540 166 500 184 470 176 446 142Z",
          COAL,
        ) +
        priest.paint +
        limbs(
          [
            [
              [196, 220, 24],
              [150, 238, 18],
              [112, 236, 13],
            ],
            [
              [372, 220, 26],
              [410, 238, 18],
              [440, 236, 13],
            ],
          ],
          SOOT,
        ) +
        bulk(fleece, CREAM, { light: CHALK, shade: HIDE }) +
        bulk(
          [
            [
              [210, 160, 70],
              [150, 120, 66],
              [92, 150, 42],
              [68, 166, 32],
            ],
          ],
          HIDE,
          { light: CLAY, shade: SOOT },
        ) +
        limb(
          [
            [150, 92, 28],
            [192, 72, 27],
            [222, 108, 24],
            [202, 150, 20],
            [166, 146, 15],
            [164, 120, 9],
          ],
          OCHRE,
        ) +
        garland.map(flower).join("") +
        patch(
          "M60 244C200 236 340 238 452 246L446 292C320 300 180 300 66 290Z",
          BONE,
          spray(240, 300, 220, 26, SOOT, 0.8),
        ) +
        patch(
          "M100 292H166V412H92ZM346 292H414L422 412H350Z",
          HIDE,
          spray(130, 400, 50, 60, SOOT, 0.8) + spray(390, 400, 50, 60, SOOT, 0.8),
        ) +
        patch(
          "M202 338H314C308 372 286 384 258 384S208 372 202 338Z",
          OCHRE,
          spray(290, 366, 40, 30, HIDE, 0.8),
        ) +
        oval(258, 338, 56, 11, BLOOD) +
        limbs(
          [
            [
              [250, 292, 7],
              [252, 330, 6],
            ],
            [
              [270, 292, 6],
              [270, 318, 5],
            ],
          ],
          RED_OCHRE,
        ) +
        bulk(
          [
            [
              [500, 250, 50],
              [430, 210, 38],
              [404, 134, 28],
            ],
          ],
          RUST,
          { light: STRAW, shade: BLOOD },
        ) +
        patch("M390 128C384 80 394 36 410 10 426 50 428 92 420 130Z", CHALK) +
        limb(
          [
            [384, 128, 13],
            [426, 130, 13],
          ],
          COAL,
        ),
    ) +
    fineLines(
      priest.lines +
        oval(112, 130, 10, 7, CREAM) +
        dots([[110, 130]], 4.4, COAL) +
        dots([[60, 160]], 4, COAL) +
        stroke(
          "M160 80 170 96M190 60 194 80M218 84 204 96M226 116 210 114M210 146 198 134",
          5,
          HIDE,
        ) +
        stroke(
          "M250 146q12-14 24 0t24 0M310 144q12-14 24 0t24 0M262 186q12-14 24 0t24 0M330 186q12-14 24 0t24 0M242 214q12-14 24 0t24 0M306 214q12-14 24 0t24 0",
          5,
          CLAY,
        ) +
        strokes(
          [
            [86, 266, 40, 0],
            [150, 272, 50, 0],
            [240, 264, 60, 0],
            [340, 272, 60, 0],
          ],
          5,
          HIDE,
        ) +
        stroke("M466 196 492 214 520 200 546 216 574 202", 6, STRAW) +
        dots(
          [
            [448, 224],
            [438, 216],
            [440, 236],
          ],
          4,
          CHALK,
        ),
    )
  );
};

const giantAboveClouds = () => {
  const sky =
    "M14 10C200-2 400-2 586 10 594 100 590 190 584 262 400 280 200 280 16 262 10 180 8 100 14 10Z";
  const arms = mirrored([
    [250, 176, 66],
    [172, 212, 52],
    [104, 170, 38],
    [70, 120, 28],
  ]);
  const digits = [
    [
      [66, 118, 14],
      [40, 96, 10],
    ],
    [
      [68, 112, 14],
      [60, 78, 10],
    ],
    [
      [78, 112, 14],
      [86, 80, 10],
    ],
    [
      [84, 126, 14],
      [110, 106, 10],
    ],
  ].flatMap((points) => mirrored(points));
  const kneeling = (x, look, skin, pelt) =>
    posed({
      at: [x, 372],
      size: 0.95,
      look,
      skin,
      pelt,
      chest: [16, -20],
      head: [30, -34],
      legs: [
        [
          [14, 14],
          [-10, 22],
        ],
      ],
      arms: [
        [
          [34, -36],
          [46, -56],
        ],
        [
          [30, -14],
          [46, -30],
        ],
      ],
    });
  return (
    pigment(
      patch(sky, COAL, spray(300, 140, 260, 150, EARTH, 0.95)) +
        strokes(
          around(19, 300, 84, 72, 74, Math.PI * 0.94, Math.PI * 2.06).map(([x, y], k) => [
            x,
            y,
            (x - 300) * (k % 2 ? 0.75 : 1.25),
            (y - 84) * (k % 2 ? 0.4 : 0.55),
          ]),
          11,
          OCHRE,
        ) +
        limbs(digits, OCHRE) +
        bulk(
          [
            ...arms,
            [
              [300, 150, 60],
              [300, 190, 150],
              [300, 236, 150],
            ],
          ],
          OCHRE,
          { light: STRAW, shade: HIDE },
        ) +
        shaded(oval(300, 84, 50, 60, CHALK), spray(320, 120, 40, 40, OCHRE, 0.7)) +
        [
          [20, 278, 70, 36],
          [112, 262, 76, 38],
          [214, 274, 78, 40],
          [318, 264, 80, 40],
          [420, 274, 78, 38],
          [512, 262, 70, 38],
          [588, 280, 60, 34],
        ]
          .map(([x, y, rx, ry]) =>
            shaded(
              oval(x, y, rx, ry, CREAM),
              spray(x, y + ry, rx, ry * 0.8, CLAY, 0.85) +
                spray(x - 10, y - ry * 0.5, rx * 0.7, ry * 0.5, CHALK, 0.95),
            ),
          )
          .join("") +
        [
          kneeling(66, 1, COAL, RED_OCHRE),
          kneeling(142, 1, BLOOD, COAL),
          kneeling(216, 1, COAL, OCHRE),
          kneeling(534, -1, COAL, RED_OCHRE),
          kneeling(458, -1, BLOOD, COAL),
          kneeling(384, -1, COAL, OCHRE),
        ].join("") +
        ground(402, EARTH),
    ) +
    fineLines(
      stroke("M276 80Q284 70 292 80M308 80Q316 70 324 80", 5, BLOOD) +
        strokes(
          around(12, 300, 200, 18, 18).map(([x, y]) => [x, y, (x - 300) * 0.9, (y - 200) * 0.9]),
          7,
          BLOOD,
        ) +
        dots([[300, 200]], 11, BLOOD) +
        dots(
          [
            [44, 40],
            [100, 30],
            [160, 60],
            [150, 120],
            [30, 200],
            [560, 44],
            [500, 30],
            [444, 62],
            [452, 120],
            [570, 200],
            [200, 30],
            [400, 30],
          ],
          4.6,
          CHALK,
        ) +
        strokes(
          arms.flatMap(([, [x, y]]) => [-12, 4, 20].map((shift) => [x + shift - 4, y - 20, 6, 42])),
          6,
          RED_OCHRE,
        ),
    )
  );
};

export const TECHS = {
  "Blessing Rituals": { seed: 220, draw: rainOfBlessing },
  "Animal Sacrifice": { seed: 221, draw: ramOnTheSlab },
  "Idea of Deity": { seed: 222, draw: giantAboveClouds },
};
