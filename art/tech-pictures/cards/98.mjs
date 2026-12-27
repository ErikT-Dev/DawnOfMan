import {
  H,
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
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
import { bulk, farHerd, hairs, patch } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const scaledChest = () => {
  const guard =
    "M170 74C180 120 176 150 150 190 156 250 146 320 136 392 240 408 360 408 464 392 454 320 444 250 450 190 424 150 420 120 430 74L372 62C356 108 330 122 300 122S244 108 228 62Z";
  const tones = [
    [HIDE, CLAY],
    [EARTH, HIDE],
    [CLAY, OCHRE],
    [SOOT, HIDE],
  ];
  const plates = Array.from({ length: 8 }, (unused, row) => 7 - row).flatMap((row) =>
    Array.from({ length: 9 }, (unused, k) => {
      const [x, y] = [92 + k * 52 + (row % 2) * 26, 56 + row * 46];
      const [colour, light] = tones[(row * 3 + k * (row % 2 === 0 ? 1 : 3)) % 4];
      return patch(
        `M${x - 28} ${y}H${x + 28}V${y + 38}C${x + 24} ${y + 58} ${x + 8} ${y + 70} ${x} ${y + 72}C${x - 8} ${y + 70} ${x - 24} ${y + 58} ${x - 28} ${y + 38}Z`,
        colour,
        spray(x, y + 66, 30, 24, light, 1) + spray(x, y + 20, 34, 24, SOOT, 0.6),
      );
    }),
  );
  const rivets = Array.from({ length: 7 }, (unused, row) =>
    Array.from({ length: 9 }, (none, k) => [92 + k * 52 + (row % 2) * 26, 56 + row * 46 + 56]),
  ).flat();
  return (
    spray(300, 220, 280, 210, "#e0a878", 0.65) +
    hand(48, 52, 0.58, -10, BLOOD) +
    farHerd([
      ["stag", 78, 200, 0.28],
      ["bison", 70, 320, 0.46],
    ]) +
    pigment(
      limbs(
        [
          [
            [196, 84, 40],
            [200, 30, 36],
            [216, -14, 34],
          ],
          [
            [404, 84, 40],
            [400, 30, 36],
            [384, -14, 34],
          ],
        ],
        BONE,
      ) +
        fill(guard, HIDE) +
        within(fill(guard, COAL), plates.join("")) +
        limb(
          [
            [136, 286, 30],
            [300, 298, 32],
            [464, 286, 30],
          ],
          CREAM,
        ) +
        patch("M272 274H328V322H272Z", BLOOD, spray(290, 284, 26, 20, RUST, 1)) +
        oval(300, 298, 12, 13, BONE) +
        limb(
          [
            [492, 188, 11],
            [548, 144, 11],
            [596, 106, 11],
          ],
          SOOT,
        ) +
        patch("M462 212 486 172 508 200Z", "#6d6157", spray(478, 186, 16, 12, CHALK, 0.8)) +
        limbs(
          [
            [
              [556, 138, 18],
              [576, 100, 8],
            ],
            [
              [566, 132, 18],
              [604, 128, 8],
            ],
          ],
          CREAM,
        ),
    ) +
    fineLines(
      within(
        fill(guard, COAL),
        dots(
          rivets.filter(([, y]) => Math.abs(y - 296) > 24),
          4.4,
          CREAM,
        ),
      ) +
        strokes(
          [
            [456, 158, 4, -30],
            [474, 150, 14, -24],
            [464, 232, 22, 16],
          ],
          7,
          CREAM,
        ) +
        strokes(
          [
            [186, 50, 24, 3],
            [190, 34, 24, 3],
            [392, 53, 24, -3],
            [390, 37, 24, -3],
          ],
          5,
          RED_OCHRE,
        ) +
        strokes(
          [
            [160, 278, 0, 16],
            [190, 281, 0, 16],
            [220, 283, 0, 16],
            [370, 283, 0, 16],
            [400, 281, 0, 16],
            [430, 278, 0, 16],
          ],
          4,
          HIDE,
        ),
    )
  );
};

const wornLeather = () => {
  const trousers =
    "M52 116H218C222 200 226 290 224 378H158C156 310 150 250 136 200 122 250 116 310 112 378H44C42 290 46 200 52 116Z";
  const vest =
    "M392 96C400 130 390 156 372 176 380 240 378 300 372 352H560C554 300 552 240 560 176 542 156 532 130 540 96L506 88C498 130 484 156 466 172 448 156 434 130 426 88Z";
  const cap = "M236 176C236 110 262 92 296 92S356 110 356 176Z";
  return (
    spray(300, 220, 330, 200, "#f8e4a8", 0.55) +
    farHerd([["stag", 296, 334, 0.32]]) +
    pigment(
      patch(
        "M-10 34C140 26 460 28 610 36V74C460 66 140 66 -10 74Z",
        EARTH,
        spray(300, 34, 320, 18, CLAY, 0.8),
      ) +
        limbs(
          [
            [
              [70, 58, 18],
              [72, 122, 13],
            ],
            [
              [200, 58, 18],
              [198, 122, 13],
            ],
            [
              [296, 58, 18],
              [296, 98, 13],
            ],
            [
              [410, 58, 18],
              [410, 102, 13],
            ],
            [
              [524, 58, 18],
              [522, 102, 13],
            ],
          ],
          CREAM,
        ) +
        patch(
          trousers,
          HIDE,
          spray(84, 250, 34, 140, CLAY, 0.9) +
            spray(192, 250, 34, 140, CLAY, 0.8) +
            spray(134, 380, 130, 40, SOOT, 0.7),
        ) +
        within(
          fill(trousers, COAL),
          limb(
            [
              [30, 128, 28],
              [240, 128, 28],
            ],
            BLOOD,
          ),
        ) +
        patch(cap, BLOOD, spray(276, 114, 40, 40, RUST, 1)) +
        limbs(
          [
            [
              [244, 176, 26],
              [240, 218, 20],
              [246, 254, 8],
            ],
            [
              [348, 176, 26],
              [352, 218, 20],
              [346, 254, 8],
            ],
          ],
          BLOOD,
        ) +
        bulk(
          [
            [
              [242, 178, 30],
              [296, 186, 32],
              [350, 178, 30],
            ],
          ],
          CREAM,
          { light: CHALK, shade: CLAY },
        ) +
        patch(vest, SOOT, spray(410, 200, 40, 120, HIDE, 1) + spray(520, 200, 40, 120, HIDE, 1)) +
        limb(
          [
            [466, 176, 9],
            [464, 260, 9],
            [466, 354, 8],
          ],
          OCHRE,
        ) +
        strokes(
          Array.from({ length: 14 }, (unused, k) => [378 + k * 13.5, 350, (k % 3) - 1, 28]),
          6,
          SOOT,
        ),
    ) +
    fineLines(
      strokes(
        [
          [66, 160, -4, 200],
          [204, 160, 4, 200],
        ].flatMap(([x, y, dx]) =>
          Array.from({ length: 9 }, (unused, k) => [x + (dx * k) / 9, y + k * 23, 0, 11]),
        ),
        5,
        CREAM,
      ) +
        dots(
          [
            [62, 128],
            [88, 129],
            [114, 130],
            [158, 130],
            [184, 129],
            [210, 128],
          ],
          6,
          OCHRE,
        ) +
        hairs(
          [
            [
              [242, 178, 30],
              [296, 186, 32],
              [350, 178, 30],
            ],
          ],
          5,
          40,
          [2, 12],
          [CLAY, HIDE],
        ) +
        stroke("M254 146 270 126 284 146 298 126 312 146 326 126 340 146", 6, OCHRE) +
        dots(
          [
            [446, 220],
            [446, 260],
            [446, 300],
            [486, 220],
            [486, 260],
            [486, 300],
          ],
          7,
          CREAM,
        ) +
        stroke(
          "M388 330H452M480 330H544M392 190Q410 180 420 150M540 190Q522 180 512 150",
          5,
          OCHRE,
        ),
    )
  );
};

const bagOfRoots = () => {
  const bag =
    "M150 178C96 220 70 282 84 340 96 394 170 402 232 402S370 394 380 340C392 282 366 220 312 178Z";
  const root = (x, y, turn, colour, light) =>
    placed(
      x,
      y,
      1,
      turn,
      limbs(
        [
          [
            [-4, -70, 7],
            [-16, -104, 6],
          ],
          [
            [4, -70, 7],
            [14, -108, 6],
          ],
        ],
        CLAY,
      ) +
        bulk(
          [
            [
              [0, 40, 40],
              [0, -30, 34],
              [0, -72, 14],
            ],
          ],
          colour,
          { light, shade: HIDE },
        ),
    );
  return (
    spray(240, 250, 290, 210, "#c2662f", 0.75) +
    farHerd(
      [
        ["stag", 470, 60, 0.3],
        ["stag", 540, 72, 0.22],
      ],
      CLAY,
      0.6,
    ) +
    hand(560, 160, 0.5, 8, OCHRE) +
    pigment(
      patch("M-10 384C150 374 440 376 610 386V420H-10Z", SOOT) +
        limb(
          [
            [128, 208, 26],
            [40, 110, 25],
            [70, 22, 25],
            [200, 0, 26],
            [350, 14, 25],
            [410, 96, 25],
            [334, 208, 26],
          ],
          RUST,
        ) +
        root(188, 160, -18, CREAM, CHALK) +
        root(282, 160, 20, CREAM, CHALK) +
        root(234, 150, 2, BRIGHT, STRAW) +
        patch(
          bag,
          OCHRE,
          spray(170, 250, 90, 80, STRAW, 1) + spray(330, 380, 160, 90, HIDE, 0.95),
        ) +
        bulk(
          [
            [
              [146, 176, 28],
              [196, 186, 32],
              [268, 186, 32],
              [318, 176, 28],
            ],
          ],
          CLAY,
          { light: STRAW, shade: HIDE },
        ) +
        limb(
          [
            [152, 204, 14],
            [232, 214, 15],
            [314, 204, 14],
          ],
          BLOOD,
        ) +
        limbs(
          [
            [
              [312, 206, 11],
              [350, 232, 10],
              [346, 280, 9],
            ],
            [
              [314, 206, 11],
              [376, 218, 10],
              [390, 262, 9],
            ],
          ],
          BLOOD,
        ) +
        oval(346, 288, 13, 14, CREAM) +
        oval(392, 270, 13, 14, CREAM) +
        limb(
          [
            [488, 292, 34],
            [494, 236, 26],
            [520, 200, 22],
          ],
          RED_OCHRE,
        ) +
        patch(
          "M476 262C440 300 426 340 436 372 446 396 540 396 552 372 560 340 540 300 504 262Z",
          RED_OCHRE,
          spray(470, 320, 36, 40, RUST, 1) + spray(520, 390, 70, 30, SOOT, 0.8),
        ) +
        limb(
          [
            [518, 204, 24],
            [530, 184, 22],
          ],
          CREAM,
        ) +
        limb(
          [
            [474, 276, 11],
            [510, 276, 11],
          ],
          OCHRE,
        ),
    ) +
    fineLines(
      strokes(
        [
          [172, 222, -10, 34],
          [202, 226, -4, 36],
          [232, 228, 0, 36],
          [262, 226, 4, 36],
          [290, 222, 10, 34],
        ],
        5,
        HIDE,
      ) +
        strokes(
          Array.from({ length: 13 }, (unused, k) => [
            112 + k * 20,
            352 + Math.sin((k * Math.PI) / 12) * 20,
            0,
            18,
          ]),
          6,
          CREAM,
        ) +
        stroke("M106 360Q230 400 360 360", 4, BLOOD) +
        dots(
          [
            [150, 300],
            [182, 312],
            [214, 318],
            [246, 318],
            [278, 312],
            [310, 300],
          ],
          7,
          RED_OCHRE,
        ) +
        stroke("M444 344H544", 6, CREAM) +
        dots(
          [
            [460, 362],
            [482, 366],
            [504, 366],
            [526, 362],
          ],
          4,
          CREAM,
        ) +
        dots(
          [
            [440, 110],
            [462, 124],
            [488, 132],
          ],
          4,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  "Leather Armor": { seed: 289, draw: scaledChest },
  "Leather Clothes": { seed: 290, draw: wornLeather },
  "Skin Bag": { seed: 291, draw: bagOfRoots },
};
