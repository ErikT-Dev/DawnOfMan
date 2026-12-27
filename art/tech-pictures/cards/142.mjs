import { blaze } from "../fire_and_stones.mjs";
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
import { farHerd, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const twoGreyBottles = () => {
  const grey = "#75695e";
  const bottle = (x, y, size, more) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [24, -210, 17],
          [72, -200, 17],
          [78, -152, 17],
          [50, -120, 17],
        ],
        "#5c5149",
      ) +
        patch(
          "M-20-262H20L16-196C22-166 62-146 68-104L62 100C40 112-40 112-62 100L-68-104C-62-146-22-166-16-196Z",
          grey,
          spray(-34, -40, 40, 150, "#d8ccba", 1) + spray(52, 30, 40, 150, COAL, 0.85),
        ) +
        limb(
          [
            [-20, -258, 16],
            [20, -258, 16],
          ],
          "#a3968a",
        ) +
        more,
    );
  const cup = (x, y) =>
    patch(
      `M${x - 32} ${y - 40}H${x + 32}L${x + 24} ${y + 20}H${x - 24}Z`,
      "#8d8073",
      spray(x - 12, y - 20, 24, 34, CHALK, 1) + spray(x + 26, y + 10, 24, 30, COAL, 0.7),
    ) + oval(x, y - 40, 32, 8, SOOT);
  return (
    spray(300, 180, 320, 180, "#f0dcae", 0.5) +
    hand(548, 52, 0.52, 10, BLOOD) +
    farHerd([
      ["stag", 52, 70, 0.26],
      ["bison", 300, 48, 0.5],
    ]) +
    pigment(
      patch(
        "M-10 322C150 310 440 312 610 324V420H-10Z",
        BLOOD,
        spray(300, 328, 300, 20, RUST, 1) + spray(300, 410, 320, 40, SOOT, 0.9),
      ) +
        bottle(
          178,
          282,
          0.95,
          patch("M-13-292H13L16-258H-16Z", CLAY, spray(-4, -284, 14, 12, STRAW, 1)),
        ) +
        bottle(392, 286, 0.82, "") +
        cup(526, 336) +
        cup(36, 350),
    ) +
    fineLines(
      stroke(
        "M114 172 128 200 142 172 156 200 170 172 184 200 198 172 212 200 226 172 240 198M112 162H244M112 210H242",
        6,
        CREAM,
      ) +
        stroke(
          "M341 236Q352 222 363 236T385 236 407 236 429 236 444 236M340 212H446M341 258H445",
          6,
          CREAM,
        ) +
        dots(
          [
            [128, 240],
            [150, 240],
            [172, 240],
            [194, 240],
            [216, 240],
            [360, 286],
            [384, 286],
            [408, 286],
            [430, 286],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [300, 384],
            [330, 390],
            [120, 396],
            [420, 392],
            [240, 396],
            [470, 384],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const kilnCutOpen = () => {
  const pot = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-13-46H13L10-32C34-24 38 6 22 26H-22C-38 6-34-24-10-32Z",
        colour,
        spray(-8, -12, 20, 24, STRAW, 1) + spray(16, 20, 26, 18, BLOOD, 0.7),
      ),
    );
  const finished = (x, y, colour, band) =>
    placed(
      x,
      y,
      1,
      0,
      patch(
        "M-18-62H18L13-42C44-32 48 12 26 38H-26C-48 12-44-32-13-42Z",
        colour,
        spray(-12, -16, 26, 34, CHALK, 1) + spray(24, 26, 30, 28, SOOT, 0.6),
      ) +
        limb(
          [
            [-36, -8, 8],
            [36, -8, 8],
          ],
          band,
        ),
    );
  return (
    spray(300, 200, 300, 200, "#c98a2e", 0.7) +
    hand(44, 48, 0.5, -10, OCHRE) +
    farHerd([["stag", 540, 70, 0.26, -1]], CLAY, 0.6) +
    softly(
      [
        [
          [300, 34, 24],
          [326, 12, 30],
          [372, 2, 34],
        ],
      ],
      CREAM,
      6,
    ) +
    pigment(
      patch("M-10 372C150 362 440 364 610 374V420H-10Z", SOOT) +
        patch("M268 40H332L340 84H260Z", CLAY, spray(286, 50, 24, 20, STRAW, 1)) +
        patch(
          "M112 380C96 224 170 72 300 72S504 224 488 380Z",
          OCHRE,
          spray(214, 150, 120, 130, CHALK, 0.9) + spray(440, 330, 120, 130, HIDE, 0.9),
        ) +
        patch(
          "M166 380C158 246 214 136 300 136S442 246 434 380Z",
          COAL,
          spray(300, 370, 170, 190, RED_OCHRE, 1) + spray(300, 380, 120, 100, BRIGHT, 1),
        ) +
        limb(
          [
            [196, 226, 13],
            [404, 226, 13],
          ],
          HIDE,
        ) +
        limb(
          [
            [174, 304, 13],
            [426, 304, 13],
          ],
          HIDE,
        ) +
        pot(248, 198, 0.8, RUST) +
        pot(300, 196, 0.94, RUST) +
        pot(352, 198, 0.8, RUST) +
        pot(208, 274, 0.86, RUST) +
        pot(268, 272, 0.98, RUST) +
        pot(332, 272, 0.98, RUST) +
        pot(392, 274, 0.86, RUST) +
        blaze(206, 388, 0.54) +
        blaze(254, 390, 0.64) +
        blaze(302, 390, 0.7) +
        blaze(350, 390, 0.64) +
        blaze(396, 388, 0.54) +
        finished(54, 340, CREAM, BLOOD) +
        [
          [540, 372],
          [582, 374],
          [520, 340],
          [562, 338],
          [544, 306],
        ]
          .map(([x, y]) => shaded(oval(x, y, 21, 18, HIDE), spray(x - 4, y - 5, 16, 13, STRAW, 1)))
          .join(""),
    ) +
    fineLines(
      strokes(
        [
          [176, 190, 22, 12],
          [150, 250, 20, 6],
          [134, 310, 20, 3],
          [230, 118, 12, 18],
          [300, 92, 0, 22],
          [370, 118, -12, 18],
          [424, 190, -22, 12],
          [450, 250, -20, 6],
          [466, 310, -20, 3],
        ],
        7,
        HIDE,
      ) +
        dots(
          [
            [540, 372],
            [582, 374],
            [520, 340],
            [562, 338],
            [544, 306],
          ],
          4,
          HIDE,
        ) +
        dots(
          [
            [250, 20],
            [226, 44],
            [350, 52],
            [240, 60],
          ],
          5,
          STRAW,
        ),
    )
  );
};

const potsUnderBrush = () => {
  const pot = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-22-62H22L17-42C58-30 62 22 34 50H-34C-62 22-58-30-17-42Z",
        colour,
        spray(-16, -14, 34, 40, STRAW, 1) + spray(26, 36, 40, 30, BLOOD, 0.8),
      ) +
        limb(
          [
            [-44, -4, 7],
            [0, 2, 7],
            [44, -4, 7],
          ],
          BLOOD,
        ),
    );
  const potter = inPose("standing", {
    at: [532, 142],
    size: 0.6,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "bun",
    arms: [
      [
        [34, -50],
        [66, -34],
      ],
      [
        [10, -30],
        [42, -16],
      ],
    ],
  });
  return (
    spray(270, 180, 300, 170, "#f6dc9a", 0.8) +
    hand(44, 46, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 390, 50, 0.24],
      ["stag", 120, 56, 0.2],
    ]) +
    pigment(
      patch(
        "M-10 224C40 218 70 222 92 230 110 330 170 374 270 374S430 330 448 230C500 220 560 222 610 226V420H-10Z",
        HIDE,
        spray(560, 240, 120, 40, CLAY, 1) +
          spray(40, 240, 100, 40, CLAY, 1) +
          spray(300, 410, 330, 40, SOOT, 0.9),
      ) +
        patch(
          "M92 230C110 330 170 374 270 374S430 330 448 230Z",
          COAL,
          spray(270, 280, 180, 90, BLOOD, 1),
        ) +
        pot(180, 292, 0.94, RUST) +
        pot(360, 292, 0.94, RUST) +
        pot(270, 306, 1.16, CLAY) +
        limbs(
          [
            [
              [96, 222, 12],
              [190, 206, 12],
              [300, 226, 11],
            ],
            [
              [240, 212, 12],
              [340, 220, 12],
              [444, 204, 11],
            ],
            [
              [130, 200, 10],
              [230, 224, 11],
              [330, 202, 10],
            ],
          ],
          EARTH,
        ) +
        blaze(130, 234, 0.8) +
        blaze(410, 234, 0.8) +
        blaze(196, 238, 1.24) +
        blaze(344, 238, 1.2) +
        blaze(270, 240, 1.62) +
        potter.paint +
        limb(
          [
            [536, 112, 9],
            [476, 128, 10],
            [380, 194, 10],
          ],
          HIDE,
        ),
    ) +
    fineLines(
      potter.lines +
        dots(
          [
            [150, 90],
            [330, 60],
            [226, 40],
            [400, 120],
            [90, 140],
            [300, 26],
          ],
          5,
          RED_OCHRE,
        ) +
        [
          [40, 300, 16],
          [70, 360, 70],
          [500, 320, -20],
          [556, 368, 40],
          [566, 290, 10],
        ]
          .map(([x, y, turn], k) =>
            placed(x, y, 1, turn, fill("M-16-10 14-14 18 10-6 14Z", k % 2 === 0 ? RUST : OCHRE)),
          )
          .join("") +
        strokes(
          [
            [20, 252, 0, -14],
            [60, 250, 0, -14],
            [480, 250, 0, -14],
            [590, 252, 0, -14],
          ],
          5,
          EARTH,
        ),
    )
  );
};

export const TECHS = {
  Stoneware: { seed: 423, draw: twoGreyBottles },
  Kiln: { seed: 424, draw: kilnCutOpen },
  "Pit-Kiln": { seed: 425, draw: potsUnderBrush },
};
