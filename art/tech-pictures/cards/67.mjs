import { ground } from "../background.mjs";
import { scallop } from "../crafts.mjs";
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
import { farHerd, mirrored, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limbs, placed, shape, within } from "../shapes.mjs";
import { puffs } from "../workshop_parts.mjs";

const drinkingWalker = () => {
  const walker = person({
    size: 1.1,
    skin: COAL,
    light: HIDE,
    pelt: RED_OCHRE,
    look: 1,
    hair: "long",
    turn: -34,
    mark: CHALK,
    hip: [222, 226],
    chest: [226, 142],
    head: [250, 84],
    arms: [
      [
        [292, 150],
        [334, 100],
      ],
      [
        [290, 122],
        [316, 60],
      ],
    ],
    legs: [
      [
        [272, 296],
        [322, 368],
        [350, 372],
      ],
      [
        [192, 306],
        [134, 366],
        [150, 388],
      ],
    ],
  });
  const bag =
    "M284 50C300 32 328 26 350 36 396 6 462 22 482 74 496 126 446 162 396 146 354 134 342 88 314 70Z";
  const vulture = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      fill(
        "M0 8C-20-14-50-18-78-2-52-6-34 4-20 18-8 26 8 26 20 18 34 4 52-6 78-2 50-18 20-14 0 8Z",
        SOOT,
      ),
    );
  return (
    spray(280, 200, 310, 200, "#d8a878", 0.65) +
    hand(556, 250, 0.56, 10, BLOOD) +
    farHerd([
      ["bison", 470, 270, 0.42, -1],
      ["bison", 70, 280, 0.34],
    ]) +
    pigment(
      ground(394, EARTH) +
        shaded(oval(72, 70, 44, 41, OCHRE), spray(80, 90, 40, 40, RUST, 0.8)) +
        patch(
          bag,
          CLAY,
          spray(420, 50, 60, 40, STRAW, 0.95) + spray(420, 150, 80, 40, SOOT, 0.85),
        ) +
        walker.paint +
        limbs(
          [
            [
              [334, 100, 15],
              [360, 104, 13],
            ],
            [
              [334, 100, 15],
              [358, 88, 13],
            ],
            [
              [316, 60, 15],
              [342, 60, 13],
            ],
            [
              [316, 60, 15],
              [342, 46, 13],
            ],
          ],
          COAL,
        ) +
        vulture(520, 200, 0.66) +
        vulture(556, 40, 0.52) +
        vulture(82, 180, 0.52),
    ) +
    fineLines(
      walker.lines +
        stroke("M388 30C378 66 390 108 414 142M440 34C434 68 444 108 464 128", 6, EARTH) +
        dots(
          [
            [410, 60],
            [416, 84],
            [426, 106],
          ],
          5,
          CREAM,
        ) +
        strokes(
          [
            [286, 104, 2, 12],
            [292, 124, 2, 12],
            [304, 100, 2, 10],
          ],
          6,
          BLOOD,
        ) +
        stroke(
          "M400 392 424 364 460 374 490 352M460 374 470 398M424 364 418 342M30 392 56 362 90 368M56 362 50 340M540 392 556 366 590 360",
          5,
          EARTH,
        ) +
        [
          [510, 336],
          [566, 322],
        ]
          .map(([x, y]) =>
            stroke(`M${x} ${y}v-34M${x} ${y - 12}l-14-12M${x} ${y - 16}l13-13`, 6, HIDE),
          )
          .join(""),
    )
  );
};

const waistedGourd = () => {
  const gourd =
    "M272 92C264 122 230 128 226 162 224 192 250 204 238 226 190 246 170 286 178 328 188 374 240 396 300 396S412 374 422 328C430 286 410 246 362 226 350 204 376 192 374 162 370 128 336 122 328 92Z";
  const leaf = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      fill(
        shape([
          [0, 40],
          [-24, 34],
          [-44, 10],
          [-30, -8],
          [-34, -30],
          [-12, -28],
          [0, -48],
          [12, -28],
          [34, -30],
          [30, -8],
          [44, 10],
          [24, 34],
        ]),
        COAL,
      ) + stroke("M0 36V-30M0 14-24 0M0 14 24 0", 5, CLAY),
    );
  const vine = [
    [-10, 90, 10],
    [60, 60, 11],
    [130, 90, 11],
    [160, 40, 10],
    [220, 14, 7],
  ];
  return (
    spray(300, 230, 300, 200, "#c2662f", 0.65) +
    hand(48, 210, 0.58, -10, STRAW) +
    hand(552, 210, 0.58, 10, STRAW) +
    pigment(
      limbs(mirrored(vine), COAL) +
        leaf(74, 122, 1.1, 170) +
        leaf(126, 48, 0.85, 30) +
        leaf(526, 122, 1.1, 190) +
        leaf(474, 48, 0.85, -30) +
        limbs(
          mirrored([
            [232, 210, 11],
            [172, 190, 11],
            [142, 260, 11],
            [176, 324, 11],
          ]),
          CREAM,
        ) +
        patch(
          gourd,
          OCHRE,
          spray(240, 300, 60, 80, CREAM, 0.9) +
            spray(264, 152, 28, 36, CREAM, 0.85) +
            spray(414, 330, 80, 100, EARTH, 0.95) +
            spray(372, 160, 34, 50, HIDE, 0.85),
        ) +
        patch("M272 40C282 26 318 26 328 40L336 96H264Z", SOOT, spray(286, 56, 18, 40, CLAY, 0.9)) +
        [
          [62, 336, 0.56],
          [538, 336, 0.56],
        ]
          .map(([x, y, size]) =>
            placed(
              x,
              y,
              size,
              0,
              patch(
                "M-14-70C-14-40-34-40-32-16-50 0-60 24-54 44-46 76 46 76 54 44 60 24 50 0 32-16 34-40 14-40 14-70Z",
                CLAY,
                spray(-20, 30, 34, 40, STRAW, 0.9) + spray(40, 50, 40, 40, SOOT, 0.7),
              ),
            ),
          )
          .join(""),
    ) +
    fineLines(
      stroke("M238 220Q300 240 362 220M234 236Q300 258 366 236", 8, CHALK) +
        within(
          fill(gourd, COAL),
          stroke(
            "M170 296Q300 332 430 296M176 356Q300 392 424 356M222 156Q300 178 378 156",
            7,
            SOOT,
          ) +
            stroke(
              "M172 330 204 312 230 344 256 322 280 352 304 326 328 352 350 322 374 342 398 312 430 330",
              8,
              BLOOD,
            ),
        ) +
        dots(
          [
            [250, 144],
            [276, 150],
            [324, 150],
            [350, 144],
          ],
          6,
          BLOOD,
        ) +
        dots(
          [
            [236, 276],
            [268, 284],
            [300, 287],
            [332, 284],
            [364, 276],
          ],
          7,
          BLOOD,
        ) +
        stroke("M276 62H324M274 76H326", 5, STRAW),
    )
  );
};

const vesselsInRain = () => {
  const puffs = [
    [60, 30, 100, 62],
    [190, 44, 96, 66],
    [320, 34, 104, 74],
    [450, 46, 96, 64],
    [560, 28, 90, 60],
  ];
  const child = inPose("running", {
    at: [512, 306],
    size: 0.62,
    look: -1,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "bun",
    turn: -20,
    arms: [
      [
        [52, -110],
        [76, -160],
      ],
      [
        [-26, -110],
        [-44, -156],
      ],
    ],
  });
  const shell = scallop(74, 346, 0.76, -6, STRAW, HIDE);
  return (
    spray(300, 240, 300, 170, "#b8864e", 0.65) +
    pigment(
      puffs
        .map(([x, y, rx, ry]) =>
          shaded(
            oval(x, y, rx, ry, BONE),
            spray(x, y + ry, rx * 1.2, ry * 0.9, COAL, 0.98) +
              spray(x - 20, y - ry * 0.4, rx * 0.8, ry * 0.5, CHALK, 0.8),
          ),
        )
        .join("") +
        limbs(
          mirrored(
            [
              [166, 216, 16],
              [160, 320, 18],
              [150, 402, 20],
            ],
            296,
          ),
          EARTH,
        ) +
        limbs(
          mirrored(
            [
              [170, 252, 12],
              [146, 214, 10],
            ],
            296,
          ),
          EARTH,
        ) +
        patch(
          "M160 236C240 250 352 250 432 236 420 320 372 366 296 368S172 320 160 236Z",
          RED_OCHRE,
          spray(230, 300, 70, 60, RUST, 0.95) + spray(330, 366, 130, 40, SOOT, 0.9),
        ) +
        shaded(oval(296, 242, 136, 22, CREAM), spray(296, 262, 130, 14, CLAY, 0.7)) +
        shell.paint +
        child.paint +
        ground(402, CLAY),
    ) +
    fineLines(
      shell.lines +
        child.lines +
        strokes(
          [
            [40, 122, -12, 40],
            [92, 132, -12, 40],
            [64, 192, -12, 40],
            [20, 214, -12, 40],
            [112, 208, -12, 40],
            [150, 130, -12, 40],
            [206, 136, -14, 44],
            [254, 124, -14, 44],
            [236, 192, -8, 28],
            [306, 138, -14, 44],
            [288, 194, -8, 26],
            [354, 126, -14, 44],
            [342, 194, -8, 26],
            [404, 136, -14, 44],
            [456, 126, -12, 40],
            [508, 130, -12, 34],
            [572, 124, -12, 40],
            [588, 200, -12, 40],
            [440, 182, -10, 30],
          ],
          7,
          CHALK,
        ) +
        stroke(
          "M250 238Q264 230 278 238M310 246Q326 238 342 246M224 226 214 210M296 222V204M368 226 380 210",
          5,
          EARTH,
        ) +
        stroke(
          "M190 300 212 284 234 306 256 288 278 312 300 290 322 312 344 288 366 306 388 284 402 298",
          7,
          CREAM,
        ) +
        dots(
          [
            [254, 338],
            [276, 346],
            [298, 348],
            [320, 346],
            [342, 338],
          ],
          5,
          STRAW,
        ),
    )
  );
};

export const TECHS = {
  "Portable Water": { seed: 196, draw: drinkingWalker },
  "Gourd Container": { seed: 197, draw: waistedGourd },
  "Rain Collecting": { seed: 198, draw: vesselsInRain },
};
