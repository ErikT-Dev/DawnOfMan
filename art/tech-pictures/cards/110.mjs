import { lined, painted } from "../figures.mjs";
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
import { farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const houseInFence = () => {
  const owner = inPose("standing", {
    at: [92, 258],
    size: 1.08,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [-32, -34],
        [-8, -4],
      ],
      [
        [56, -78],
        [116, -86],
      ],
    ],
  });
  const fence = (y, size, count, colour, light) =>
    Array.from({ length: count }, (unused, k) => {
      const x = 234 + k * (372 / (count - 1));
      return patch(
        `M${x - 13 * size} ${y + 78 * size}L${x - 13 * size} ${y + 14 * size} ${x} ${y - 6 * size} ${x + 13 * size} ${y + 14 * size} ${x + 13 * size} ${y + 78 * size}Z`,
        colour,
        spray(x - 4, y + 10, 16, 40, light, 1),
      );
    }).join("");
  return (
    spray(380, 90, 260, 130, "#f0c080", 0.75) +
    hand(44, 48, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 214, 60, 0.24],
      ["stag", 560, 62, 0.22, -1],
    ]) +
    pigment(
      patch("M-10 384C150 376 440 378 610 386V420H-10Z", SOOT) +
        patch(
          "M222 206C340 196 500 198 612 206V390H214Z",
          BRIGHT,
          spray(400, 210, 220, 60, STRAW, 0.8) + spray(400, 390, 230, 60, HIDE, 0.8),
        ) +
        fence(192, 0.76, 13, HIDE, CLAY) +
        limb(
          [
            [222, 224, 11],
            [612, 222, 11],
          ],
          HIDE,
        ) +
        patch(
          "M316 170H502V318H316Z",
          CREAM,
          spray(360, 200, 90, 70, CHALK, 1) + spray(420, 326, 130, 40, CLAY, 0.9),
        ) +
        patch(
          "M280 178C330 130 372 84 410 52 446 84 490 130 540 178 460 192 360 192 280 178Z",
          BLOOD,
          spray(370, 100, 90, 60, RUST, 1) + spray(410, 192, 160, 26, SOOT, 0.8),
        ) +
        patch("M378 318V236C384 220 420 220 428 236V318Z", COAL) +
        patch("M452 214H484V246H452Z", COAL) +
        shaded(oval(262, 282, 22, 15, EARTH), spray(256, 274, 18, 10, CLAY, 1)) +
        limb(
          [
            [568, 306, 13],
            [566, 250, 11],
          ],
          HIDE,
        ) +
        shaded(oval(566, 236, 34, 30, COAL), spray(556, 222, 30, 20, HIDE, 1)) +
        fence(302, 1.06, 12, CREAM, CHALK) +
        limb(
          [
            [224, 338, 13],
            [420, 334, 13],
            [614, 338, 13],
          ],
          HIDE,
        ) +
        patch(
          "M168 392C162 340 174 314 194 312 216 314 226 342 220 392Z",
          "#8d8073",
          spray(186, 330, 26, 34, CHALK, 1),
        ) +
        oval(194, 350, 12, 13, BLOOD) +
        owner.paint,
    ) +
    fineLines(
      owner.lines +
        stroke(
          "M322 158Q410 172 498 158M344 134Q410 146 474 134M368 110Q410 118 450 110M390 86Q410 92 430 86",
          5,
          OCHRE,
        ) +
        dots(
          [
            [556, 230],
            [574, 222],
            [580, 244],
            [560, 248],
          ],
          5,
          RUST,
        ) +
        strokes(
          [
            [250, 270, 2, -12],
            [290, 260, 2, -12],
            [520, 260, 2, -12],
            [300, 294, 2, -12],
            [540, 292, 2, -12],
          ],
          4,
          HIDE,
        ) +
        dots([[414, 282]], 4, OCHRE),
    )
  );
};

const bandsOfPeople = () => {
  const figure = (x, y, size, skin, pelt, arms, more = {}) =>
    inPose("front", {
      at: [x, y],
      size,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt,
      hair: "short",
      arms,
      ...more,
    });
  const down = [
    [
      [-40, -46],
      [-34, -8],
    ],
    [
      [40, -46],
      [34, -8],
    ],
  ];
  const ruler = figure(
    300,
    86,
    0.38,
    RUST,
    CREAM,
    [
      [
        [-50, -50],
        [-70, -10],
      ],
      [
        [50, -50],
        [70, -10],
      ],
    ],
    { hair: "long" },
  );
  const guards = [120, 210, 390, 480].map((x) =>
    figure(x, 166, 0.4, COAL, OCHRE, [
      [
        [-40, -46],
        [-30, -8],
      ],
      [
        [42, -56],
        [56, -86],
      ],
    ]),
  );
  const makers = [92, 176, 260, 344, 428, 512].map((x, k) =>
    figure(x, 262, 0.38, k % 2 === 0 ? RUST : OCHRE, k % 2 === 0 ? COAL : BLOOD, down),
  );
  const bent = [96, 194, 292, 390, 488].map((x) =>
    inPose("standing", {
      at: [x, 354],
      size: 0.36,
      skin: OCHRE,
      light: CHALK,
      pelt: BLOOD,
      hair: "short",
      chest: [44, -52],
      head: [78, -88],
      arms: [
        [
          [20, -90],
          [0, -98],
        ],
        [
          [70, -30],
          [84, 4],
        ],
      ],
    }),
  );
  const load = ([x, y]) =>
    shaded(oval(x, y, 34, 21, "#8d8073"), spray(x - 8, y - 12, 28, 16, CHALK, 0.9));
  return (
    hand(18, 210, 0.36, -10, BLOOD) +
    pigment(
      patch("M212 14H388L394 128H206Z", BRIGHT, spray(300, 40, 120, 60, STRAW, 1)) +
        patch(
          "M44 118C200 112 400 112 556 118V222H44Z",
          BLOOD,
          spray(300, 118, 260, 30, RUST, 0.8),
        ) +
        patch(
          "M40 214C200 208 400 208 560 214V312H40Z",
          CREAM,
          spray(300, 230, 260, 30, CHALK, 1) + spray(300, 316, 270, 30, CLAY, 0.7),
        ) +
        patch(
          "M36 306C200 300 400 300 564 306V404H36Z",
          COAL,
          spray(300, 310, 260, 30, HIDE, 0.8),
        ) +
        patch("M258 34C270 20 330 20 342 34L348 120H252Z", BLOOD, spray(280, 40, 40, 40, RUST, 1)) +
        limbs(
          [
            [
              [36, 120, 13],
              [300, 116, 13],
              [564, 120, 13],
            ],
            [
              [32, 216, 13],
              [300, 212, 13],
              [568, 216, 13],
            ],
            [
              [28, 310, 13],
              [300, 306, 13],
              [572, 310, 13],
            ],
          ],
          OCHRE,
        ) +
        [100, 198, 296, 394, 492].map((x) => load([x, 326])).join("") +
        painted([ruler, ...guards, ...makers, ...bent]) +
        fill("M282 2 290 12 300 0 310 12 318 2 316 22H284Z", CREAM) +
        [120, 210, 390, 480]
          .map((x) =>
            limb(
              [
                [x + 24, 218, 6],
                [x + 23, 124, 6],
              ],
              CREAM,
            ),
          )
          .join("") +
        "",
    ) +
    fineLines(
      lined([ruler, ...guards, ...makers, ...bent]) +
        strokes(
          [117, 213, 307].flatMap((y) =>
            [52, 150, 164, 246, 340, 426, 440, 532].map((x) => [x, y - 5, 9, 11]),
          ),
          4,
          HIDE,
        ) +
        dots(
          [
            [232, 40],
            [230, 66],
            [234, 92],
            [368, 40],
            [370, 66],
            [366, 92],
          ],
          6,
          BLOOD,
        ),
    )
  );
};

const potDownTheLine = () => {
  const worker = (x, skin, pelt, hair) =>
    inPose("standing", {
      at: [x, 260],
      size: 0.96,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt,
      hair,
      arms: [
        [
          [36, -44],
          [72, -46],
        ],
        [
          [32, -30],
          [74, -22],
        ],
      ],
    });
  const crew = [
    worker(60, COAL, CREAM, "short"),
    worker(214, RED_OCHRE, COAL, "bun"),
    worker(368, COAL, BLOOD, "long"),
  ];
  const jug = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-18-44H18L14-30C44-20 50 20 28 42H-28C-50 20-44-20-14-30Z",
        colour,
        spray(-14, -12, 26, 34, light, 1) + spray(16, 44, 40, 24, SOOT, 0.7),
      ),
    );
  const zigzag = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      stroke("M-36 0-24-14-12 0 0-14 12 0 24-14 36 0", 7, colour) + stroke("M-32 16H32", 6, colour),
    );
  const shelf = [
    [492, 98],
    [556, 98],
    [492, 208],
    [556, 208],
    [492, 318],
    [556, 318],
  ];
  return (
    spray(280, 150, 320, 180, "#fbecc0", 0.7) +
    hand(44, 46, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 150, 56, 0.24],
      ["stag", 300, 60, 0.24],
    ]) +
    pigment(
      patch("M-10 390C150 382 440 384 610 392V420H-10Z", HIDE) +
        patch("M446 24H612V392H446Z", SOOT, spray(530, 60, 100, 60, EARTH, 1)) +
        shelf
          .map(([x, y], k) =>
            jug(
              x,
              y,
              0.72,
              k % 3 === 0 ? CREAM : k % 3 === 1 ? RUST : BRIGHT,
              k % 3 === 0 ? CHALK : STRAW,
            ),
          )
          .join("") +
        limbs(
          [
            [
              [440, 136, 15],
              [612, 136, 15],
            ],
            [
              [440, 246, 15],
              [612, 246, 15],
            ],
            [
              [440, 356, 15],
              [612, 356, 15],
            ],
          ],
          CLAY,
        ) +
        painted(crew.slice(0, 1)) +
        shaded(oval(152, 224, 36, 31, "#8d8073"), spray(142, 210, 30, 24, CHALK, 0.9)) +
        painted(crew.slice(1, 2)) +
        jug(306, 222, 0.94, RED_OCHRE, RUST) +
        painted(crew.slice(2)) +
        jug(456, 222, 0.94, CREAM, CHALK) +
        patch(
          "M112 394C112 356 134 340 160 340S206 356 206 394Z",
          HIDE,
          spray(146, 350, 40, 24, CLAY, 1),
        ) +
        patch("M142 394C142 374 176 374 176 394Z", COAL),
    ) +
    fineLines(
      lined(crew) +
        shelf.map(([x, y], k) => zigzag(x, y + 2, 0.66, k % 3 === 0 ? BLOOD : CREAM)).join("") +
        zigzag(456, 224, 0.9, BLOOD) +
        dots(
          [
            [142, 214],
            [160, 230],
            [148, 240],
          ],
          4,
          HIDE,
        ) +
        dots(
          [
            [156, 388],
            [164, 390],
          ],
          4,
          RUST,
        ) +
        strokes(
          [
            [290, 384, 40, 2],
            [20, 402, 60, 0],
            [240, 402, 50, 0],
          ],
          5,
          SOOT,
        ),
    )
  );
};

export const TECHS = {
  Property: { seed: 325, draw: houseInFence },
  "Caste System": { seed: 326, draw: bandsOfPeople },
  "Labor Division": { seed: 327, draw: potDownTheLine },
};
