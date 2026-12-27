import { ground } from "../background.mjs";
import { face, lined, painted } from "../figures.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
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
import { bandsOn, bulk, farHerd, grass, patch, ripples } from "../patches.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";
import { posed } from "../small_parts.mjs";

const twoTribesTable = () => {
  const sharer = (x, y, look, skin, pelt, size) =>
    posed({
      at: [x, y],
      size,
      look,
      skin,
      pelt,
      chest: [6, -28],
      head: [11, -48],
      legs: [
        [
          [17, 8],
          [6, 22],
        ],
        [
          [13, 14],
          [-10, 20],
        ],
      ],
      arms: [
        [
          [22, -20],
          [38, -12],
        ],
        [
          [18, -28],
          [36, -22],
        ],
      ],
    });
  const back = [
    [104, 134, 1],
    [180, 104, 1],
    [256, 90, 1],
    [344, 90, -1],
    [420, 104, -1],
    [496, 134, -1],
  ];
  const front = [
    [90, 280, 1],
    [160, 330, 1],
    [236, 354, 1],
    [364, 354, -1],
    [440, 330, -1],
    [510, 280, -1],
  ];
  const seated = (list, size) =>
    list
      .map(([x, y, look]) =>
        look === 1 ? sharer(x, y, 1, BLOOD, CREAM, size) : sharer(x, y, -1, COAL, RED_OCHRE, size),
      )
      .join("");
  return (
    spray(300, 210, 320, 200, "#f8e4a8", 0.6) +
    hand(46, 50, 0.52, -10, BLOOD) +
    hand(554, 50, 0.52, 10, BLOOD) +
    pigment(
      seated(back, 1.42) +
        shaded(oval(300, 230, 208, 72, EARTH), "") +
        shaded(
          oval(300, 212, 210, 68, CREAM),
          spray(240, 190, 140, 40, CHALK, 0.9) + spray(330, 280, 200, 40, CLAY, 0.8),
        ) +
        patch(
          "M262 130H338C340 172 326 190 308 194L310 218 332 230H268L290 218 292 194C274 190 260 172 262 130Z",
          RED_OCHRE,
          spray(280, 150, 24, 34, RUST, 0.95) + spray(330, 190, 30, 40, SOOT, 0.7),
        ) +
        shaded(oval(300, 132, 39, 11, COAL), "") +
        [
          [190, 204],
          [410, 204],
        ]
          .map(
            ([x, y]) =>
              shaded(oval(x, y, 38, 16, HIDE), spray(x - 10, y - 6, 26, 10, CLAY, 0.8)) +
              [
                [-16, -5],
                [0, -9],
                [16, -5],
              ]
                .map(([dx, dy]) => oval(x + dx, y + dy, 9, 8, OCHRE))
                .join(""),
          )
          .join("") +
        seated(front, 1.6) +
        ground(404, EARTH),
    ) +
    fineLines(
      stroke("M272 160 286 148 300 160 314 148 328 160", 5, CREAM) +
        dots(around(26, 300, 212, 192, 56), 4.5, BLOOD) +
        strokes(
          [
            [272, 112, -10, -16],
            [300, 108, 0, -20],
            [328, 112, 10, -16],
          ],
          7,
          BLOOD,
        ) +
        strokes(
          [
            [250, 254, 30, 4],
            [320, 256, 30, -2],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const touchingForeheads = () => {
  const chief = (look, skin, light, mark) =>
    face({
      at: [300 - look * 66, 150],
      size: 2.2,
      look,
      turn: look * 6,
      skin,
      light,
      hair: "short",
      mark,
    });
  const chiefs = [chief(1, RUST, STRAW, CHALK), chief(-1, COAL, HIDE, OCHRE)];
  const plume = (look, colour) =>
    [-62, -38, -14, 10]
      .map((turn) =>
        placed(
          300 - look * 110,
          84,
          1,
          turn * look,
          patch(
            "M-6 0C-20-30-16-74 0-92 16-74 20-30 6 0Z",
            colour,
            spray(0, -76, 16, 24, SOOT, 0.7),
          ),
        ),
      )
      .join("");
  const cloak = "M286 420C284 350 270 270 226 242 170 226 90 250 56 320 40 360 36 390 34 420Z";
  return (
    spray(300, 190, 310, 210, "#d8b088", 0.6) +
    farHerd([
      ["stag", 50, 190, 0.24],
      ["stag", 550, 190, 0.24, -1],
    ]) +
    hand(44, 60, 0.5, -10, BLOOD) +
    hand(556, 60, 0.5, 10, BLOOD) +
    pigment(
      patch(cloak, SOOT, spray(130, 280, 90, 50, HIDE, 0.95)) +
        `<g transform="translate(600 0) scale(-1 1)">${patch(cloak, OCHRE, spray(130, 280, 90, 50, STRAW, 0.95) + spray(200, 420, 150, 50, HIDE, 0.8))}</g>` +
        plume(1, OCHRE) +
        plume(-1, RED_OCHRE) +
        bulk(
          [
            [
              [206, 180, 74],
              [196, 262, 92],
            ],
          ],
          RUST,
          { light: STRAW, shade: HIDE },
        ) +
        bulk(
          [
            [
              [394, 180, 74],
              [404, 262, 92],
            ],
          ],
          COAL,
          { light: HIDE, shade: COAL },
        ) +
        painted(chiefs) +
        limb(
          [
            [176, 398, 11],
            [286, 360, 12],
          ],
          HIDE,
        ) +
        limb(
          [
            [318, 374, 12],
            [408, 392, 11],
          ],
          HIDE,
        ) +
        patch("M430 396 404 380 398 402Z", COAL, ""),
    ) +
    fineLines(
      lined(chiefs) +
        [-1, 1]
          .map((side) =>
            dots(
              [
                [300 + side * 60, 252],
                [300 + side * 80, 268],
                [300 + side * 104, 276],
                [300 + side * 130, 274],
                [300 + side * 154, 264],
              ],
              9,
              side < 0 ? CHALK : BLOOD,
            ),
          )
          .join("") +
        stroke("M74 320C130 300 200 304 262 326M60 352C120 334 200 338 270 356", 8, OCHRE) +
        stroke("M526 320C470 300 400 304 338 326M540 352C480 334 400 338 330 356", 8, BLOOD) +
        strokes(
          [
            [286, 58, -6, -26],
            [300, 54, 0, -30],
            [314, 58, 6, -26],
          ],
          8,
          BLOOD,
        ) +
        strokes(
          [
            [286, 360, 8, -10],
            [288, 364, 12, 2],
            [316, 374, -8, -8],
            [318, 378, -10, 4],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const skullPosts = () => {
  const posts = [
    [78, 112, 0.92],
    [226, 84, 1.06],
    [374, 92, 1.06],
    [522, 116, 0.92],
  ];
  const skull = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      limbs(
        [
          [
            [-22, -26, 20],
            [-62, -34, 16],
            [-74, -80, 5],
          ],
          [
            [22, -26, 20],
            [62, -34, 16],
            [74, -80, 5],
          ],
        ],
        SOOT,
      ) +
        patch(
          "M-32-34C-14-46 14-46 32-34 36-10 22 8 18 48 8 58-8 58-18 48-22 8-36-10-32-34Z",
          CHALK,
          spray(16, 20, 26, 60, CLAY, 0.85),
        ) +
        oval(-14, -10, 8, 10, COAL) +
        oval(14, -10, 8, 10, COAL) +
        oval(-6, 38, 3, 6, COAL) +
        oval(6, 38, 3, 6, COAL),
    );
  return (
    spray(300, 150, 330, 180, "#e8b888", 0.65) +
    farHerd([
      ["bison", 150, 226, 0.36],
      ["stag", 450, 220, 0.24, -1],
    ]) +
    hand(300, 212, 0.62, 0, BLOOD) +
    pigment(
      posts
        .map(([x, y]) =>
          bulk(
            [
              [
                [x, y + 40, 26],
                [x + 2, 200, 28],
                [x, 330, 32],
              ],
            ],
            HIDE,
            { light: CLAY, shade: SOOT },
          ),
        )
        .join("") +
        patch(
          "M-10 300C80 262 180 256 300 254S520 262 610 296V420H-10Z",
          EARTH,
          spray(300, 262, 280, 30, HIDE, 0.95) + spray(300, 420, 330, 50, COAL, 0.85),
        ) +
        patch(
          "M-10 366C80 346 170 372 280 354S480 322 610 330V366C500 360 420 380 300 392S90 388-10 404Z",
          CREAM,
          spray(200, 390, 260, 20, CLAY, 0.8),
        ) +
        limbs(
          [
            [
              [90, 176, 7],
              [150, 206, 7],
              [212, 170, 7],
            ],
            [
              [238, 170, 7],
              [300, 158, 7],
              [362, 172, 7],
            ],
            [
              [386, 172, 7],
              [450, 206, 7],
              [510, 178, 7],
            ],
          ],
          SOOT,
        ) +
        posts.map(([x, y, size]) => skull(x, y, size)).join(""),
    ) +
    fineLines(
      posts
        .map(
          ([x, y]) =>
            bandsOn(
              [
                [x, y + 76, 0.1, 14],
                [x, y + 92, 0.1, 14],
              ],
              8,
              RED_OCHRE,
            ) +
            strokes(
              [
                [x - 14, y + 96, -8, 34],
                [x - 6, y + 98, -3, 38],
                [x + 12, y + 96, 8, 32],
              ],
              6,
              RED_OCHRE,
            ),
        )
        .join("") +
        ripples(
          [
            [30, 378, 4],
            [200, 374, 5],
            [380, 356, 5],
            [500, 348, 3],
          ],
          6,
          HIDE,
        ) +
        dots(
          [
            [150, 212],
            [300, 164],
            [450, 212],
          ],
          9,
          BLOOD,
        ) +
        grass(6, 268, COAL),
    )
  );
};

export const TECHS = {
  "Shared Ceremony": { seed: 253, draw: twoTribesTable },
  Diplomacy: { seed: 254, draw: touchingForeheads },
  "Territory Claim": { seed: 255, draw: skullPosts },
};
