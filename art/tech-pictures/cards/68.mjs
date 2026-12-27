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
import { limb, limbs, placed, within } from "../shapes.mjs";

const polingRaft = () => {
  const poler = person({
    size: 1.12,
    skin: COAL,
    light: HIDE,
    pelt: RED_OCHRE,
    look: -1,
    hair: "long",
    mark: CHALK,
    hip: [446, 192],
    chest: [438, 108],
    head: [412, 48],
    skirt: 0.7,
    arms: [
      [
        [482, 106],
        [520, 78],
      ],
      [
        [478, 142],
        [522, 136],
      ],
    ],
    legs: [
      [
        [430, 244],
        [428, 292],
        [402, 298],
      ],
      [
        [470, 244],
        [478, 292],
        [454, 298],
      ],
    ],
  });
  const goatling = (x, y, size, colour, light, shade) =>
    placed(
      x,
      y,
      size,
      0,
      bulk(
        [
          [
            [-58, -8, 54],
            [0, -4, 58],
            [48, -14, 50],
          ],
          [
            [-62, 0, 26],
            [-66, 42, 16],
            [-64, 84, 13],
          ],
          [
            [-38, 4, 24],
            [-32, 44, 15],
            [-32, 84, 13],
          ],
          [
            [36, 4, 24],
            [34, 44, 15],
            [34, 84, 13],
          ],
          [
            [58, 0, 22],
            [62, 44, 14],
            [62, 84, 13],
          ],
          [
            [52, -26, 40],
            [74, -60, 28],
            [102, -52, 18],
          ],
          [
            [-80, -24, 13],
            [-94, -46, 9],
          ],
        ],
        colour,
        { light, shade },
      ) +
        limb(
          [
            [76, -72, 14],
            [62, -104, 11],
            [32, -112, 5],
          ],
          COAL,
        ) +
        limb(
          [
            [86, -70, 13],
            [82, -106, 10],
            [58, -122, 5],
          ],
          COAL,
        ) +
        limb(
          [
            [92, -42, 11],
            [90, -20, 4],
          ],
          COAL,
        ) +
        dots([[84, -60]], 4, COAL),
    );
  const logs = [
    [268, 0],
    [298, 1],
    [326, 0],
  ];
  const scale = (x, y) => `M${x - 26} ${y}C${x - 20} ${y + 24} ${x + 20} ${y + 24} ${x + 26} ${y}`;
  return (
    spray(280, 160, 320, 180, "#f8e4a8", 0.6) +
    hand(48, 56, 0.58, -10, BLOOD) +
    farHerd([
      ["bison", 330, 50, 0.4],
      ["bison", 270, 62, 0.3],
    ]) +
    pigment(
      fill("M-10 336C100 326 200 344 300 336S500 328 612 338V420H-10Z", BLOOD) +
        logs
          .map(
            ([y, dark]) =>
              bulk(
                [
                  [
                    [26 + dark * 12, y, 34],
                    [300, y + 2, 34],
                    [566 - dark * 12, y, 34],
                  ],
                ],
                dark ? HIDE : EARTH,
                { light: CLAY, shade: COAL },
              ) + shaded(oval(574 - dark * 12, y, 15, 18, STRAW), spray(574, y, 8, 9, HIDE, 0.8)),
          )
          .join("") +
        goatling(108, 172, 0.98, CHALK, CHALK, BONE) +
        goatling(266, 172, 0.98, RUST, STRAW, BLOOD) +
        poler.paint +
        limb(
          [
            [536, 6, 15],
            [524, 200, 16],
            [508, 402, 15],
          ],
          SOOT,
        ) +
        limbs(
          [
            [
              [522, 78, 20],
              [540, 76, 15],
            ],
            [
              [522, 136, 20],
              [538, 134, 15],
            ],
          ],
          COAL,
        ),
    ) +
    fineLines(
      poler.lines +
        strokes(
          [90, 104, 330, 344, 560, 574].map((x) => [x - 40, 252, -6, 92]),
          8,
          CREAM,
        ) +
        stroke(
          [0, 1, 2]
            .flatMap((row) =>
              Array.from({ length: 13 }, (unused, k) =>
                scale(k * 52 + (row % 2) * 26 - 10, 352 + row * 20),
              ),
            )
            .join(""),
          5,
          STRAW,
        ),
    )
  );
};

const trunkOverGorge = () => {
  const crosser = person({
    size: 1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    look: 1,
    hair: "bun",
    mark: CHALK,
    hip: [292, 150],
    chest: [298, 88],
    head: [312, 44],
    skirt: 0.6,
    arms: [
      [
        [240, 76],
        [184, 58],
      ],
      [
        [352, 74],
        [410, 48],
      ],
    ],
    legs: [
      [
        [328, 176],
        [330, 210],
        [356, 214],
      ],
      [
        [266, 176],
        [252, 210],
        [276, 214],
      ],
    ],
  });
  const cliff =
    "M-10 236C60 226 130 236 178 230 196 270 168 300 186 340 200 370 176 396 184 420H-10Z";
  return (
    spray(300, 120, 320, 160, "#e8b888", 0.55) +
    hand(48, 60, 0.58, -10, BLOOD) +
    hand(552, 60, 0.58, 10, BLOOD) +
    farHerd([
      ["stag", 116, 150, 0.28],
      ["bison", 500, 160, 0.5, -1],
    ]) +
    pigment(
      patch("M160 236H440V420H160Z", RED_OCHRE, spray(300, 250, 160, 60, SOOT, 0.95)) +
        patch(
          "M196 262C206 320 190 370 196 420H408C414 370 396 320 404 262Z",
          CREAM,
          spray(300, 262, 130, 40, HIDE, 0.85),
        ) +
        limbs(
          [
            [
              [228, 268, 5],
              [234, 330, 9],
              [224, 392, 5],
            ],
            [
              [262, 290, 4],
              [258, 340, 8],
              [266, 380, 4],
            ],
            [
              [296, 266, 6],
              [302, 320, 10],
              [294, 384, 5],
            ],
            [
              [332, 296, 4],
              [328, 340, 8],
              [336, 390, 4],
            ],
            [
              [368, 268, 5],
              [362, 330, 9],
              [372, 392, 5],
            ],
          ],
          HIDE,
        ) +
        patch(cliff, SOOT, spray(80, 236, 120, 40, HIDE, 0.9)) +
        `<g transform="translate(600 0) scale(-1 1)">${patch(cliff, SOOT, spray(80, 236, 120, 40, HIDE, 0.9))}</g>` +
        [
          [210, 404, 40, 20],
          [262, 410, 46, 24],
          [320, 408, 48, 24],
          [382, 404, 42, 20],
        ]
          .map(([x, y, rx, ry]) => oval(x, y, rx, ry, CREAM))
          .join("") +
        limbs(
          [
            [
              [500, 220, 18],
              [530, 180, 13],
              [524, 148, 8],
            ],
            [
              [526, 184, 10],
              [556, 164, 6],
            ],
            [
              [116, 236, 16],
              [92, 266, 9],
            ],
          ],
          CLAY,
        ) +
        bulk(
          [
            [
              [34, 228, 58],
              [300, 236, 52],
              [588, 226, 44],
            ],
          ],
          CLAY,
          { light: STRAW, shade: EARTH },
        ) +
        shaded(oval(28, 228, 22, 30, STRAW), spray(28, 228, 12, 16, HIDE, 0.95)) +
        crosser.paint,
    ) +
    fineLines(
      crosser.lines +
        stroke(
          "M76 222C140 226 170 232 220 228M110 244C190 250 260 252 330 246M380 232C440 228 500 232 560 222M420 248 520 242",
          5,
          EARTH,
        ) +
        strokes(
          [
            [40, 300, 60, 6],
            [80, 340, 70, -6],
            [30, 380, 60, 4],
            [470, 300, 70, -4],
            [450, 344, 60, 6],
            [510, 382, 60, -4],
          ],
          5,
          CLAY,
        ) +
        stroke(
          "M140 262C146 296 132 320 142 356M160 262C166 284 156 300 162 322M446 260C438 296 452 322 442 360",
          6,
          OCHRE,
        ) +
        dots(
          [
            [142, 300],
            [138, 340],
            [446, 306],
            [446, 344],
            [162, 306],
          ],
          7,
          OCHRE,
        ),
    )
  );
};

const wadingChain = () => {
  const places = [
    [82, 146, 0.72],
    [214, 176, 0.92],
    [390, 204, 1.18],
  ];
  const waders = places.map(([x, y, size]) =>
    person({
      size,
      skin: COAL,
      light: HIDE,
      pelt: COAL,
      look: 1,
      hair: "short",
      mark: CHALK,
      hip: [x, y + 84 * size],
      chest: [x, y],
      head: [x + 14 * size, y - 60 * size],
      arms: [
        [
          [x + 58 * size, y - 50 * size],
          [x + 44 * size, y - 108 * size],
        ],
        [
          [x - 46 * size, y - 50 * size],
          [x - 20 * size, y - 108 * size],
        ],
      ],
    }),
  );
  const load = ([x, y, size], k) =>
    placed(
      x + 12 * size,
      y - 134 * size,
      size,
      -3,
      k === 1
        ? patch("M-72 24C-72-30 72-30 72 24Z", OCHRE, spray(-20, -10, 50, 30, STRAW, 0.9))
        : patch("M-76-28H76V26H-76Z", k ? CREAM : BONE, spray(0, 30, 90, 24, CLAY, 0.8)),
    );
  const binding = ([x, y, size]) =>
    placed(x + 12 * size, y - 134 * size, size, -3, stroke("M-38-26V24M38-26V24", 8, BLOOD));
  const river = "M-10 178C60 184 120 210 200 222S350 250 420 268 560 292 612 290V420H-10Z";
  return (
    spray(300, 130, 320, 170, "#c2662f", 0.55) +
    hand(550, 60, 0.6, 10, STRAW) +
    farHerd(
      [
        ["stag", 520, 170, 0.3, -1],
        ["stag", 574, 186, 0.22, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      painted(waders) +
        places.map(load).join("") +
        patch(
          river,
          OCHRE,
          spray(260, 230, 330, 40, STRAW, 0.95) + spray(100, 420, 300, 90, HIDE, 0.8),
        ) +
        patch(
          "M-10 330C40 316 70 292 104 300 118 286 146 288 152 306 200 314 262 330 306 352 262 372 160 384 90 392 50 396 10 392-10 396Z",
          SOOT,
          spray(120, 310, 120, 20, EARTH, 0.95),
        ) +
        oval(128, 306, 17, 14, CREAM),
    ) +
    fineLines(
      within(`<path d="M0 0H600V270L420 262 200 216 0 174Z"/>`, lined(waders)) +
        places.map(binding).join("") +
        stroke(
          "M20 214C70 218 110 234 160 244M270 266C310 272 330 278 366 288M450 296C500 306 540 312 590 312M190 280C250 288 290 304 350 316M400 330C460 340 510 344 580 344M340 372C410 366 470 380 560 376M30 256C70 262 100 268 130 276",
          7,
          HIDE,
        ) +
        oval(130, 306, 5, 10, COAL) +
        stroke(
          "M90 366 108 350 124 366 142 350 160 364 178 348 196 360 214 346 230 356 248 346 262 354",
          6,
          CREAM,
        ) +
        dots(
          [
            [280, 344],
            [20, 344],
            [44, 334],
            [66, 326],
          ],
          5,
          CLAY,
        ),
    )
  );
};

export const TECHS = {
  Raft: { seed: 199, draw: polingRaft },
  "Log Bridge": { seed: 200, draw: trunkOverGorge },
  "Water Crossing": { seed: 201, draw: wadingChain },
};
