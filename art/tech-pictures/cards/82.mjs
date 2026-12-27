import { bison, stagAt } from "../background.mjs";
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
  BONE,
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
import { bandsOn, bulk, farHerd, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { posed } from "../small_parts.mjs";

const carriedHut = () => {
  const carrier = (x, y, skin, pelt, size = 1.75) =>
    posed({
      at: [x, y],
      size,
      skin,
      pelt,
      chest: [7, -28],
      head: [13, -48],
      legs: [
        [
          [15, 14],
          [10, 38],
        ],
        [
          [-10, 18],
          [-26, 32],
        ],
      ],
      arms: [
        [
          [20, -36],
          [16, -60],
        ],
        [
          [-8, -40],
          [-2, -62],
        ],
      ],
    });
  const dome = "M-134 66C-140-10-92-88 0-94 92-88 140-10 134 66 60 74-60 74-134 66Z";
  return (
    spray(300, 160, 320, 190, "#a86a3e", 0.75) +
    hand(46, 60, 0.56, -10, OCHRE) +
    farHerd(
      [
        ["stag", 530, 60, 0.26],
        ["stag", 480, 80, 0.18],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        "M-10 366C120 350 200 344 320 326S520 294 610 276V420H-10Z",
        OCHRE,
        spray(140, 356, 200, 24, STRAW, 0.9) + spray(400, 420, 300, 60, HIDE, 0.95),
      ) +
        limb(
          [
            [14, 246, 17],
            [300, 208, 18],
            [592, 168, 16],
          ],
          CLAY,
        ) +
        placed(
          300,
          140,
          1.12,
          -7,
          limbs(
            [
              [
                [-20, -112, 9],
                [14, -86, 9],
              ],
              [
                [18, -114, 9],
                [-10, -86, 9],
              ],
            ],
            HIDE,
          ) +
            patch(
              dome,
              CREAM,
              spray(-50, -40, 80, 60, CHALK, 0.9) + spray(100, 40, 60, 90, HIDE, 0.85),
            ) +
            patch(
              "M-34 70C-38 16-22-14 4-16 30-12 42 20 38 70Z",
              COAL,
              spray(0, 70, 40, 40, HIDE, 0.8),
            ),
        ) +
        carrier(66, 284, RUST, COAL) +
        carrier(178, 270, COAL, CREAM) +
        carrier(418, 236, RUST, COAL) +
        carrier(536, 220, COAL, CREAM),
    ) +
    fineLines(
      placed(
        300,
        140,
        1.12,
        -7,
        stroke(
          "M-112-10C-96-14-80-6-62-10M-122 26C-100 20-80 30-54 24M58-16C78-22 96-12 116-16M58 22C80 16 100 28 128 22M-74-52C-30-70 30-70 74-52",
          8,
          RED_OCHRE,
        ),
      ) +
        bandsOn(
          [
            [84, 238, 1.4, 9],
            [240, 216, 1.4, 9],
            [360, 200, 1.4, 9],
            [480, 184, 1.4, 9],
          ],
          6,
          CREAM,
        ) +
        stroke("M20 380C32 366 44 378 38 388M118 384C130 370 142 382 136 392", 6, HIDE) +
        strokes(
          [
            [200, 380, 60, -6],
            [320, 362, 70, -10],
            [450, 344, 80, -14],
            [250, 402, 90, -4],
          ],
          6,
          HIDE,
        ),
    )
  );
};

const paintedTent = () => {
  const tent = "M300 54C330 120 420 260 520 372 380 382 220 382 80 372 180 260 270 120 300 54Z";
  const zigzag = (y) =>
    stroke(
      `M60 ${y}${Array.from({ length: 32 }, (unused, k) => `l15 ${k % 2 ? 18 : -18}`).join("")}`,
      7,
      CREAM,
    );
  return (
    spray(300, 210, 330, 210, "#a8682e", 0.75) +
    hand(50, 60, 0.6, -10, BLOOD) +
    hand(550, 60, 0.6, 10, BLOOD) +
    farHerd([
      ["bison", 110, 160, 0.4],
      ["bison", 500, 160, 0.4, -1],
    ]) +
    pigment(
      patch(
        "M-10 360C160 350 440 352 610 362V420H-10Z",
        SOOT,
        spray(300, 362, 300, 16, HIDE, 0.8),
      ) +
        limbs(
          [
            [
              [252, -6, 11],
              [320, 96, 13],
            ],
            [
              [282, -10, 11],
              [304, 90, 13],
            ],
            [
              [318, -10, 11],
              [296, 90, 13],
            ],
            [
              [350, -4, 11],
              [280, 96, 13],
            ],
          ],
          HIDE,
        ) +
        patch(
          tent,
          CREAM,
          spray(220, 230, 70, 130, CHALK, 0.9) +
            spray(480, 330, 90, 120, HIDE, 0.85) +
            spray(110, 380, 110, 40, CLAY, 0.8),
        ) +
        within(
          fill(tent, COAL),
          fill("M200 30H400V126C340 116 260 116 200 126Z", BLOOD) +
            fill("M40 322C200 314 400 314 560 322V390H40Z", RED_OCHRE),
        ) +
        patch(
          "M300 156C322 230 348 310 364 380H238C254 310 280 230 300 156Z",
          COAL,
          spray(300, 380, 60, 50, HIDE, 0.95),
        ) +
        patch(
          "M300 156C330 200 384 300 420 378L364 380C348 310 322 230 300 156Z",
          OCHRE,
          spray(380, 330, 40, 70, HIDE, 0.7),
        ) +
        blaze(300, 392, 0.42),
    ) +
    fineLines(
      bison(196, 276, 0.72, BLOOD, SOOT) +
        stagAt(446, 296, 0.24, SOOT, -1) +
        stagAt(254, 196, 0.2, SOOT) +
        dots(
          [
            [350, 176],
            [362, 198],
            [374, 220],
          ],
          6,
          BLOOD,
        ) +
        within(fill(tent, COAL), zigzag(356)) +
        stroke("M262 110 276 94 290 110 304 94 318 110 332 94 346 110", 6, CREAM) +
        strokes(
          [
            [84, 372, -26, 20],
            [516, 372, 26, 20],
          ],
          7,
          OCHRE,
        ),
    )
  );
};

const roundSkinBoat = () => {
  const bowl = "M96 218C100 318 180 380 300 384 420 380 500 318 504 218Z";
  const man = inPose("sitting", {
    at: [286, 206],
    size: 0.98,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [56, -92],
        [106, -84],
      ],
      [
        [50, -44],
        [122, -20],
      ],
    ],
  });
  const seal = (x, y, size, look) =>
    placed(
      x,
      y,
      size,
      0,
      bulk(
        [
          [
            [0, 60, 76],
            [0, 20, 62],
            [6, -12, 50],
          ],
        ],
        COAL,
        { light: HIDE, shade: COAL },
      ),
      look,
    );
  const sealFace = (x, y, size, look) =>
    placed(
      x,
      y,
      size,
      0,
      dots(
        [
          [4, -16],
          [24, -16],
        ],
        4,
        CREAM,
      ) + stroke("M16-2 0 6M16-2 34 4M16 2 4 14M16 2 32 12", 3, BONE),
      look,
    );
  const water = "M-10 296C60 284 130 304 200 294S360 304 440 292 560 302 610 292V420H-10Z";
  return (
    spray(300, 180, 320, 180, "#d8b088", 0.6) +
    hand(50, 60, 0.6, -10, BLOOD) +
    farHerd([
      ["stag", 140, 90, 0.26],
      ["stag", 190, 104, 0.18],
    ]) +
    pigment(
      patch(
        water,
        HIDE,
        spray(300, 300, 320, 20, CLAY, 0.8) + spray(300, 420, 330, 60, COAL, 0.9),
      ) +
        seal(52, 262, 0.92, 1) +
        seal(552, 254, 0.92, -1) +
        shaded(oval(300, 220, 206, 34, SOOT), spray(300, 206, 150, 18, HIDE, 0.8)) +
        man.paint +
        patch(
          bowl,
          OCHRE,
          spray(200, 270, 110, 60, STRAW, 0.95) + spray(320, 392, 220, 60, HIDE, 0.95),
        ) +
        limb(
          [
            [384, 60, 13],
            [420, 200, 14],
            [446, 300, 15],
          ],
          CREAM,
        ) +
        patch(
          "M430 296 466 288C484 330 484 366 472 392 452 392 436 350 430 296Z",
          CREAM,
          spray(466, 380, 26, 40, CLAY, 0.8),
        ),
    ) +
    fineLines(
      man.lines +
        within(
          fill(bowl, COAL),
          stroke(
            "M170 210C176 290 210 350 250 392M250 210C254 290 266 350 284 392M350 210C346 290 334 350 316 392M430 210C424 290 390 350 350 392M90 268C200 296 400 296 510 268M110 320C220 350 380 350 490 320",
            9,
            BLOOD,
          ),
        ) +
        strokes(
          Array.from({ length: 15 }, (unused, k) => [104 + k * 28, 214, 6, 18]),
          7,
          CHALK,
        ) +
        sealFace(52, 262, 0.92, 1) +
        sealFace(552, 254, 0.92, -1) +
        ripples(
          [
            [10, 348, 3],
            [30, 384, 4],
            [500, 356, 3],
            [470, 398, 4],
            [140, 400, 4],
          ],
          7,
          CREAM,
        ),
    )
  );
};

export const TECHS = {
  "Mobile Home": { seed: 241, draw: carriedHut },
  "Hide Tent": { seed: 242, draw: paintedTent },
  "Hide Boat": { seed: 243, draw: roundSkinBoat },
};
