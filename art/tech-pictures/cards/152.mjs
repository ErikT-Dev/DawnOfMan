import { person } from "../figures.mjs";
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
  CHALK,
  CLAY,
  COAL,
  CREAM,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, fist, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const newbornFromThePool = () => {
  const mother = person({
    size: 1.16,
    hip: [196, 330],
    chest: [218, 244],
    head: [250, 176],
    skin: COAL,
    light: HIDE,
    pelt: COAL,
    hair: "long",
    arms: [
      [
        [286, 236],
        [332, 176],
      ],
      [
        [298, 256],
        [350, 192],
      ],
    ],
    legs: [],
  });
  const midwife = inPose("kneeling", {
    at: [520, 248],
    size: 0.78,
    look: -1,
    skin: RED_OCHRE,
    light: STRAW,
    shade: BLOOD,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [40, -62],
        [82, -72],
      ],
      [
        [44, -48],
        [86, -50],
      ],
    ],
  });
  const baby =
    bulk(
      [
        [
          [346, 158, 42],
          [350, 124, 38],
        ],
        [
          [334, 128, 17],
          [308, 104, 14],
          [302, 82, 11],
        ],
        [
          [364, 128, 17],
          [390, 106, 14],
          [398, 84, 11],
        ],
        [
          [340, 164, 22],
          [318, 186, 17],
          [328, 208, 12],
        ],
        [
          [356, 166, 22],
          [378, 188, 17],
          [370, 210, 12],
        ],
      ],
      CREAM,
      { light: CHALK, shade: CLAY },
    ) +
    shaded(
      oval(350, 82, 29, 28, CREAM),
      spray(344, 74, 24, 20, CHALK, 1) + spray(360, 104, 24, 16, CLAY, 0.8),
    ) +
    patch("M326 72C330 48 370 48 374 72 360 62 340 62 326 72Z", SOOT);
  const pool = patch(
    "M-10 300C60 282 130 292 200 290 330 286 470 300 610 290V420H-10Z",
    BLOOD,
    spray(240, 320, 240, 40, RUST, 0.9) + spray(300, 410, 330, 40, SOOT, 0.9),
  );
  return (
    spray(350, 110, 240, 170, "#f0c080", 1) +
    hand(48, 50, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 130, 72, 0.26],
      ["stag", 500, 60, 0.24, -1],
    ]) +
    pigment(
      patch(
        "M252-10C276 60 250 130 272 200 290 250 300 280 296 320H452C470 240 440 170 462 100 470 60 452 20 456-10Z",
        HIDE,
        spray(356, 120, 90, 110, CLAY, 0.7),
      ) +
        patch("M430 314C440 296 520 288 610 292V420H440Z", HIDE) +
        midwife.paint +
        mother.paint +
        pool +
        patch("M430 420C430 350 480 306 610 304V420Z", HIDE, spray(520, 330, 80, 30, CLAY, 1)) +
        baby +
        [
          [30, 392, 44, 24],
          [110, 404, 36, 20],
          [470, 396, 40, 22],
          [556, 390, 46, 26],
        ]
          .map(([x, y, rx, ry]) =>
            shaded(
              oval(x, y, rx, ry, "#8d8073"),
              spray(x - 10, y - 10, rx, ry, CHALK, 1) + spray(x + 14, y + 14, rx, ry, COAL, 0.7),
            ),
          )
          .join(""),
    ) +
    fineLines(
      within(patch("M-10-10H610V288H-10Z", COAL), mother.lines) +
        within(patch("M-10-10H610V300H-10Z", COAL), midwife.lines) +
        stroke(
          "M118 318C160 304 250 304 292 318M80 340C150 322 280 322 336 340M50 362C140 342 300 342 384 362M160 376C220 366 270 368 320 380",
          6,
          CREAM,
        ) +
        stroke("M338 82q5 5 10 0M356 82q5 5 10 0", 3.4, COAL) +
        oval(352, 96, 6, 5, RED_OCHRE) +
        dots(
          [
            [330, 224],
            [318, 246],
            [336, 262],
            [368, 228],
            [376, 252],
            [354, 246],
            [310, 272],
            [364, 276],
          ],
          5.5,
          CHALK,
        ) +
        strokes(
          [
            [302, 40, -14, -16],
            [350, 34, 0, -20],
            [398, 42, 14, -16],
          ],
          6,
          STRAW,
        ),
    )
  );
};

const breadOnTheFoot = () => {
  const foot = [
    [
      [150, -30, 128],
      [156, 90, 122],
      [168, 210, 128],
      [176, 268, 124],
    ],
    [
      [164, 280, 124],
      [280, 284, 112],
      [380, 304, 92],
      [430, 318, 72],
    ],
  ];
  const toes = [
    [384, 258, 30],
    [412, 266, 33],
    [438, 278, 36],
    [460, 296, 40],
    [470, 328, 58],
  ];
  const maggot = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      bulk(
        [
          [
            [-16, 0, 11],
            [0, -6, 15],
            [15, 0, 12],
          ],
        ],
        CREAM,
        { light: CHALK, shade: CLAY },
      ) +
        strokes(
          [
            [-6, -10, 0, 12],
            [4, -11, 0, 12],
          ],
          2.6,
          CLAY,
        ),
    );
  return (
    spray(280, 240, 330, 200, "#a4683a", 0.7) +
    hand(44, 48, 0.5, -10, OCHRE) +
    farHerd(
      [
        ["stag", 330, 62, 0.26, -1],
        ["stag", 412, 74, 0.2, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch("M-10 356C150 346 440 348 610 358V420H-10Z", SOOT) +
        bulk(foot, RUST, {
          light: STRAW,
          shade: BLOOD,
          more: spray(390, 310, 110, 60, RED_OCHRE, 1),
        }) +
        toes
          .map(
            ([x, y, r]) =>
              shaded(
                oval(x, y, r * 0.72, r * 0.66, RUST),
                spray(x - 4, y - 8, r * 0.7, r * 0.5, STRAW, 1) +
                  spray(x - 6, y + r * 0.6, r * 0.9, r * 0.5, BLOOD, 1),
              ) + oval(x + r * 0.34, y - 3, r * 0.24, r * 0.2, CREAM),
          )
          .join("") +
        patch(
          "M190 170C230 140 310 158 350 208 376 240 372 276 346 288 290 300 220 282 196 252 176 226 168 192 190 170Z",
          OCHRE,
          spray(250, 180, 80, 40, STRAW, 1) + spray(300, 290, 90, 30, HIDE, 0.9),
        ) +
        [
          [232, 196, 19],
          [292, 208, 23],
          [252, 240, 17],
          [324, 250, 20],
          [282, 264, 13],
          [212, 222, 11],
        ]
          .map(([x, y, r]) =>
            shaded(oval(x, y, r, r * 0.84, "#6d6157"), spray(x, y, r * 0.8, r * 0.66, CHALK, 1)),
          )
          .join("") +
        limb(
          [
            [230, 132, 20],
            [208, 220, 21],
            [180, 346, 20],
          ],
          CREAM,
        ) +
        limb(
          [
            [366, 200, 20],
            [330, 262, 21],
            [298, 344, 20],
          ],
          CREAM,
        ) +
        limb(
          [
            [96, 150, 20],
            [170, 158, 21],
            [232, 144, 20],
          ],
          CREAM,
        ) +
        limb(
          [
            [594, 62, 24],
            [548, 126, 22],
          ],
          HIDE,
        ) +
        patch(
          "M556 116 536 104C506 142 480 190 470 236 506 212 542 172 560 130Z",
          "#8d8073",
          spray(476, 222, 30, 50, RUST, 1) +
            spray(474, 230, 16, 26, STRAW, 1) +
            spray(540, 120, 20, 24, CHALK, 0.9),
        ) +
        maggot(530, 384, 10) +
        maggot(470, 394, -14) +
        maggot(574, 372, 30) +
        maggot(400, 386, 6),
    ) +
    fineLines(
      strokes(
        [
          [424, 238, 12, -20],
          [454, 248, 18, -16],
          [404, 232, 4, -20],
        ],
        6,
        STRAW,
      ) +
        dots(
          [
            [60, 392],
            [130, 384],
            [220, 394],
            [320, 392],
          ],
          5,
          OCHRE,
        ) +
        dots(
          [
            [120, 40],
            [150, 70],
            [176, 36],
            [120, 96],
            [186, 90],
          ],
          5,
          CREAM,
        ) +
        strokes(
          [
            [216, 150, 6, 10],
            [204, 330, 8, -6],
          ],
          4,
          CLAY,
        ),
    )
  );
};

const shellPouringOnKnee = () => {
  const holder = fist({
    at: [500, 74],
    size: 0.86,
    flip: -1,
    turn: 14,
    skin: COAL,
    light: HIDE,
    elbow: [-230, -30],
  });
  const tips = around(7, 56, 0, 136, 104, Math.PI - 0.84, Math.PI + 1.12);
  const shell = placed(
    410,
    88,
    1,
    -36,
    shaded(
      fill(`M66-8L${tips.map(([x, y]) => `${x} ${y}`).join(" ")} 66 8Z`, STRAW) +
        tips.map(([x, y]) => oval(x, y, 17, 17, STRAW)).join("") +
        oval(58, 0, 20, 24, STRAW),
      spray(-50, -30, 70, 50, CHALK, 1) + spray(10, 50, 80, 30, CLAY, 0.9),
    ) +
      limbs(
        tips.slice(1).map(([x, y], k) => [
          [50, 0, 5],
          [(x + tips[k][0]) / 2 - 6, (y + tips[k][1]) / 2, 8],
        ]),
        BLOOD,
      ),
  );
  return (
    spray(160, 130, 220, 150, "#f0dcae", 0.6) +
    hand(46, 50, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 140, 76, 0.28],
      ["bison", 60, 180, 0.5],
    ]) +
    pigment(
      patch(
        "M210-10C226 60 214 120 240 180 300 240 420 220 480 270 530 300 570 290 610 310V-10Z",
        HIDE,
        spray(420, 60, 170, 80, CLAY, 0.7) + spray(560, 280, 120, 80, SOOT, 0.9),
      ) +
        patch("M-10 372C150 362 440 364 610 374V420H-10Z", BLOOD) +
        bulk(
          [
            [
              [-30, 330, 150],
              [120, 266, 134],
              [270, 226, 116],
              [306, 230, 108],
            ],
            [
              [306, 230, 108],
              [350, 310, 88],
              [388, 400, 74],
            ],
          ],
          RUST,
          { light: STRAW, shade: BLOOD },
        ) +
        patch(
          "M-10 246C40 226 90 206 130 196 160 236 176 290 172 336 110 356 50 384-10 400Z",
          COAL,
          spray(60, 240, 90, 40, HIDE, 1),
        ) +
        patch(
          "M226 186C250 176 262 190 282 186 306 184 330 196 344 214 326 224 316 236 296 232 270 236 262 218 244 216 234 206 226 200 226 186Z",
          BLOOD,
          spray(284, 208, 40, 16, COAL, 0.9),
        ) +
        holder.paint +
        shell +
        limb(
          [
            [354, 142, 27],
            [328, 162, 23],
            [306, 194, 19],
          ],
          CHALK,
        ) +
        limbs(
          [
            [
              [304, 194, 22],
              [334, 236, 34],
              [356, 296, 28],
              [372, 356, 12],
            ],
            [
              [300, 198, 18],
              [272, 236, 15],
              [262, 280, 7],
            ],
          ],
          CREAM,
        ) +
        patch(
          "M454 336H574C570 374 546 392 514 392S458 374 454 336Z",
          OCHRE,
          spray(490, 350, 40, 24, CHALK, 1),
        ) +
        limbs(
          [
            [
              [490, 338, 17],
              [474, 312, 17],
              [466, 292, 5],
            ],
            [
              [512, 336, 17],
              [512, 304, 18],
              [516, 278, 5],
            ],
            [
              [536, 338, 17],
              [552, 312, 17],
              [562, 292, 5],
            ],
          ],
          SOOT,
        ),
    ) +
    fineLines(
      holder.lines +
        strokes(
          [
            [238, 182, -6, -14],
            [270, 182, -2, -14],
            [306, 184, 4, -14],
          ],
          5,
          COAL,
        ) +
        dots(
          [
            [276, 160],
            [340, 180],
            [366, 196],
            [250, 290],
            [396, 324],
            [320, 316],
            [286, 262],
          ],
          5.5,
          CHALK,
        ) +
        stroke("M20 330 40 312 60 326 80 304 100 318 120 296 140 310 158 290", 6, OCHRE) +
        stroke("M464 360 480 350 496 362 512 350 528 362 544 350 560 360", 5, BLOOD) +
        dots(
          [
            [60, 396],
            [200, 392],
            [300, 398],
            [430, 394],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  "Water Birth": { seed: 453, draw: newbornFromThePool },
  "Infection Remedy": { seed: 454, draw: breadOnTheFoot },
  "Cleaning Wounds": { seed: 455, draw: shellPouringOnKnee },
};
