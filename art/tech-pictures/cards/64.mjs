import { lined, painted, person } from "../figures.mjs";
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
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, patch } from "../patches.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";
import { fish } from "../small_parts.mjs";

const bowlsToTheSun = () => {
  const places = [
    [112, 236, 0.9],
    [300, 214, 1.12],
    [488, 236, 0.9],
  ];
  const bathers = places.map(([x, y, size]) =>
    person({
      size,
      skin: COAL,
      light: HIDE,
      pelt: RED_OCHRE,
      mark: CHALK,
      isFront: true,
      hair: "short",
      hip: [x, y + 80 * size],
      chest: [x, y],
      head: [x, y - 62 * size],
      arms: [-1, 1].map((side) => [
        [x + side * 60 * size, y - 44 * size],
        [x + side * 30 * size, y - 112 * size],
      ]),
    }),
  );
  const water = "M-10 296C60 284 110 302 180 292S320 300 400 290 540 302 612 290V420H-10Z";
  const ring = ([x, , size], k) => {
    const y = k === 1 ? 314 : 312;
    return [44, 70, 98]
      .map((reach) =>
        stroke(
          `M${x - reach * size} ${y}C${x - reach * size} ${y + reach * 0.42} ${x + reach * size} ${y + reach * 0.42} ${x + reach * size} ${y}`,
          6,
          HIDE,
        ),
      )
      .join("");
  };
  const flower = (x, y) =>
    around(6, x, y, 13, 7)
      .map(([px, py]) => oval(px, py, 8, 6, RED_OCHRE))
      .join("") + oval(x, y, 6, 4, CREAM);
  return (
    spray(300, 60, 330, 190, BRIGHT, 0.6) +
    pigment(
      shaded(
        oval(300, 24, 150, 118, OCHRE),
        spray(270, 10, 110, 80, STRAW, 0.9) + spray(300, 130, 130, 40, RUST, 0.7),
      ) +
        strokes(
          around(13, 300, 24, 168, 134, 0.05, Math.PI + 0.1).map(([x, y]) => [
            x,
            y,
            (x - 300) * 0.2,
            (y - 24) * 0.2,
          ]),
          10,
          OCHRE,
        ) +
        painted(bathers) +
        places
          .map(([x, y, size]) =>
            placed(
              x,
              y - 128 * size,
              size,
              0,
              patch(
                "M-54-22H54C50 14 24 28 0 28S-50 14-54-22Z",
                CREAM,
                spray(30, 10, 40, 30, CLAY, 0.8),
              ),
            ),
          )
          .join("") +
        patch(
          water,
          BONE,
          spray(300, 290, 340, 30, CHALK, 0.9) + spray(300, 420, 340, 60, CLAY, 0.85),
        ),
    ) +
    fineLines(
      within(`<path d="M0 0H600V288H0Z"/>`, lined(bathers)) +
        places.map(ring).join("") +
        places
          .map(([x, y, size]) =>
            stroke(
              `M${x - 40 * size} ${y - 132 * size}l12 12 12-12 12 12 12-12 12 12 12-12`,
              5,
              BLOOD,
            ),
          )
          .join("") +
        [
          [30, 376],
          [206, 384],
          [394, 382],
          [572, 372],
          [208, 318],
          [394, 316],
        ]
          .map(([x, y]) => flower(x, y))
          .join(""),
    )
  );
};

const paintedPaddle = () => {
  const at = (art) => placed(236, 222, 1.12, 48, art);
  const blade = "M-6-60C50-52 68 0 64 70 60 130 30 168 0 176-30 168-60 130-64 70-68 0-50-52 6-60Z";
  const eddy = (x, y, size, flip) =>
    placed(
      x,
      y,
      size,
      0,
      stroke("M-70 14C-40-30 34-36 44 0 48 32-6 38-14 12-14-4 10-8 14 6", 8, CREAM),
      flip,
    );
  return (
    spray(300, 180, 320, 200, "#f8e4a8", 0.6) +
    hand(52, 56, 0.6, -10, BLOOD) +
    farHerd([
      ["stag", 330, 60, 0.24],
      ["stag", 392, 74, 0.18],
    ]) +
    pigment(
      patch(
        "M-10 318C60 300 120 330 190 316S330 330 400 314 540 328 612 312V420H-10Z",
        SOOT,
        spray(300, 420, 340, 60, COAL, 0.9),
      ) +
        at(
          bulk(
            [
              [
                [0, -360, 32],
                [0, -200, 32],
                [0, -20, 38],
              ],
            ],
            HIDE,
            { light: CLAY, shade: EARTH },
          ) +
            patch(
              blade,
              RED_OCHRE,
              spray(-40, 60, 40, 120, RUST, 0.95) +
                spray(56, 90, 30, 110, SOOT, 0.7) +
                fill("M-80-2H80V40H-80ZM-80 122H80V190H-80Z", CREAM),
            ),
        ) +
        limbs(
          [
            [
              [506, 366, 8],
              [510, 280, 8],
            ],
            [
              [532, 366, 8],
              [528, 280, 8],
            ],
            [
              [468, 240, 14],
              [508, 254, 52],
              [556, 264, 28],
              [590, 280, 7],
            ],
            [
              [486, 246, 22],
              [472, 202, 15],
              [500, 168, 13],
              [494, 134, 17],
            ],
            [
              [494, 132, 15],
              [452, 142, 4],
            ],
            [
              [496, 126, 9],
              [532, 116, 4],
            ],
          ],
          COAL,
        ),
    ) +
    fineLines(
      at(
        stroke("M-52 24-34 10-17 32 0 10 17 32 34 10 52 24", 8, COAL) +
          dots(around(10, 0, 82, 25, 25), 5, CREAM) +
          dots([[0, 82]], 11, COAL) +
          dots(
            [
              [-28, 136],
              [0, 140],
              [28, 136],
              [-12, 154],
              [12, 154],
            ],
            6,
            BLOOD,
          ) +
          stroke("M-12-92H12M-12-108H12M-12-124H12M-12-236H12M-12-252H12", 7, CREAM),
      ) +
        dots([[492, 130]], 3.4, CREAM) +
        strokes(
          [
            [498, 244, 22, 4],
            [516, 258, 24, 4],
            [492, 262, 18, 4],
          ],
          4,
          CLAY,
        ) +
        eddy(72, 368, 0.8, 1) +
        eddy(250, 374, 0.62, -1) +
        eddy(398, 360, 0.8, 1) +
        eddy(568, 386, 0.5, -1) +
        strokes(
          [
            [92, 262, 0, 14],
            [70, 232, 0, 12],
            [112, 226, 0, 12],
            [52, 270, 0, 12],
          ],
          7,
          EARTH,
        ),
    )
  );
};

const dugoutCanoe = () => {
  const paddler = (x, skin, light, pelt) =>
    person({
      size: 0.95,
      skin,
      light,
      pelt,
      look: 1,
      hair: "long",
      mark: CHALK,
      hip: [x, 236],
      chest: [x + 16, 158],
      head: [x + 36, 98],
      arms: [
        [
          [x + 56, 152],
          [x + 76, 118],
        ],
        [
          [x + 50, 194],
          [x + 88, 204],
        ],
      ],
    });
  const paddlers = [paddler(142, RED_OCHRE, RUST, CREAM), paddler(352, RUST, STRAW, COAL)];
  const oar = (x) =>
    limb(
      [
        [x + 72, 84, 13],
        [x + 94, 260, 13],
      ],
      CREAM,
    ) +
    patch(
      `M${x + 82} 250C${x + 68} 290 ${x + 80} 356 ${x + 104} 370 ${x + 128} 352 ${x + 122} 280 ${x + 102} 246Z`,
      CREAM,
      spray(x + 118, 320, 20, 60, CLAY, 0.9),
    );
  const hull =
    "M8 200C40 218 70 230 110 234H490C530 230 566 216 594 190 592 262 548 324 480 330H130C66 326 16 270 8 200Z";
  return (
    spray(300, 170, 320, 190, "#b8864e", 0.7) +
    hand(44, 60, 0.58, -10, OCHRE) +
    hand(556, 60, 0.58, 10, OCHRE) +
    farHerd([["bison", 300, 48, 0.4]], CLAY, 0.5) +
    pigment(
      painted(paddlers) +
        patch(
          hull,
          OCHRE,
          spray(300, 236, 290, 24, STRAW, 0.95) + spray(300, 336, 290, 50, SOOT, 0.95),
        ) +
        patch("M60 240C200 250 400 250 540 238 460 268 140 268 60 240Z", SOOT) +
        oar(142) +
        oar(352) +
        fish(70, 372, 0.8, 4, STRAW, SOOT) +
        fish(330, 384, 0.8, -4, STRAW, SOOT) +
        fish(544, 366, 0.8, 6, RUST, CREAM, -1),
    ) +
    fineLines(
      within(`<path d="M0 0H600V232H0Z"/>`, lined(paddlers)) +
        stroke(
          "M72 284C160 298 200 290 226 294M262 296C330 300 390 294 436 296M476 294 540 274M130 312H222M264 314H430",
          5,
          HIDE,
        ) +
        stroke("M36 226C52 220 62 238 50 244 42 248 36 240 42 234", 5, COAL) +
        dots(
          [
            [566, 220],
            [548, 230],
            [560, 240],
          ],
          5,
          BLOOD,
        ) +
        strokes(
          [
            [14, 336, 40, 0],
            [76, 344, 46, 2],
            [150, 338, 44, 0],
            [286, 342, 50, 0],
            [360, 350, 42, 0],
            [490, 340, 52, 0],
            [566, 330, 30, 0],
            [130, 384, 52, 0],
            [210, 376, 40, 0],
            [404, 388, 60, 0],
            [452, 372, 34, 0],
          ],
          7,
          CHALK,
        ),
    )
  );
};

export const TECHS = {
  "Water Rituals": { seed: 187, draw: bowlsToTheSun },
  Oar: { seed: 188, draw: paintedPaddle },
  Logboat: { seed: 189, draw: dugoutCanoe },
};
