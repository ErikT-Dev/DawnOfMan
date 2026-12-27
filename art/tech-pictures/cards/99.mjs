import { ear } from "../field_parts.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
  BONE,
  BRIGHT,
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
import { bandsOn, bulk, farHerd, fist, grass, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const hoeSwungHigh = () => {
  const farmer = inPose("standing", {
    at: [246, 252],
    size: 1.14,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    chest: [-14, -78],
    head: [-6, -142],
    arms: [
      [
        [30, -124],
        [40, -178],
      ],
      [
        [10, -130],
        [-12, -172],
      ],
    ],
  });
  const clumps = [
    [508, 92, 48, 40],
    [560, 74, 56, 46],
    [486, 142, 38, 28],
    [552, 140, 58, 40],
  ];
  return (
    spray(280, 200, 300, 210, "#c2662f", 0.7) +
    hand(44, 326, 0.54, -10, OCHRE) +
    farHerd(
      [
        ["stag", 80, 150, 0.28],
        ["stag", 128, 166, 0.2],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      limbs(
        [
          [
            [540, 340, 24],
            [536, 240, 20],
            [544, 150, 16],
          ],
          [
            [538, 240, 13],
            [500, 190, 11],
            [492, 150, 8],
          ],
        ],
        SOOT,
      ) +
        clumps
          .map(([x, y, rx, ry], k) =>
            shaded(
              oval(x, y, rx, ry, k % 2 === 0 ? COAL : SOOT),
              spray(x - 10, y - 14, rx, ry * 0.8, HIDE, 0.9),
            ),
          )
          .join("") +
        patch(
          "M-10 382C90 370 230 392 330 380 370 340 470 316 610 322V420H-10Z",
          BRIGHT,
          spray(480, 326, 140, 26, STRAW, 1) + spray(300, 420, 330, 40, HIDE, 0.9),
        ) +
        limb(
          [
            [180, 14, 19],
            [250, 44, 19],
            [372, 84, 20],
          ],
          STRAW,
        ) +
        bulk(
          [
            [
              [362, 62, 34],
              [368, 122, 52],
              [360, 172, 62],
            ],
          ],
          "#8d8073",
          { light: CHALK, shade: SOOT },
        ) +
        farmer.paint +
        limb(
          [
            [344, 92, 13],
            [386, 72, 13],
          ],
          BLOOD,
        ) +
        limb(
          [
            [354, 104, 12],
            [390, 90, 12],
          ],
          BLOOD,
        ) +
        [
          [352, 356, 22, 16],
          [386, 340, 26, 19],
          [424, 348, 24, 17],
          [372, 316, 14, 10],
          [418, 302, 12, 9],
          [340, 322, 9, 7],
        ]
          .map(([x, y, rx, ry]) =>
            shaded(oval(x, y, rx, ry, HIDE), spray(x - 6, y - 6, rx, ry, CLAY, 1)),
          )
          .join(""),
    ) +
    fineLines(
      farmer.lines +
        strokes(
          [
            [400, 40, -24, -18],
            [420, 62, -22, -20],
            [416, 100, 4, 34],
            [430, 90, 6, 30],
          ],
          6,
          CREAM,
        ) +
        strokes(
          [
            [470, 360, 26, 2],
            [530, 350, 30, 3],
            [500, 388, 30, 2],
            [80, 396, 34, 2],
            [560, 380, 24, 2],
          ],
          5,
          HIDE,
        ) +
        dots(
          [
            [500, 84],
            [532, 66],
            [570, 90],
            [548, 130],
            [494, 136],
            [580, 132],
          ],
          6,
          OCHRE,
        ),
    )
  );
};

const toothedSickle = () => {
  const reaper = fist({
    at: [306, 344],
    size: 0.95,
    turn: -30,
    skin: RUST,
    light: STRAW,
    elbow: [-230, 60],
  });
  const ear = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      limb(
        [
          [0, 0, 9],
          [4, 90, 9],
          [0, 190, 9],
        ],
        CLAY,
      ) +
        [0, 1, 2, 3, 4]
          .map((k) =>
            [-1, 1]
              .map((side) =>
                shaded(
                  oval(
                    side * 10,
                    -k * 17,
                    9,
                    14,
                    k % 2 === 0 ? HIDE : BRIGHT,
                    `transform="rotate(${side * 26} ${side * 10} ${-k * 17})"`,
                  ),
                  spray(side * 12, -k * 17 - 6, 10, 8, STRAW, 0.7),
                ),
              )
              .join(""),
          )
          .join("") +
        strokes(
          [
            [-14, -60, -8, -36],
            [-4, -76, -4, -40],
            [6, -76, 4, -40],
            [15, -60, 9, -36],
          ],
          4,
          HIDE,
        ),
    );
  const curve = [
    [330, 372, 40],
    [246, 300, 42],
    [168, 222, 46],
    [152, 126, 48],
    [218, 44, 48],
    [330, 26, 44],
    [424, 84, 36],
    [458, 164, 14],
  ];
  const teeth = [
    [204, 224, 66],
    [186, 178, 88],
    [192, 130, 112],
    [216, 92, 136],
    [256, 68, 160],
    [302, 62, 182],
    [344, 72, 205],
    [380, 98, 226],
    [408, 134, 244],
  ];
  return (
    spray(300, 200, 290, 200, "#d8b088", 0.6) +
    hand(48, 48, 0.56, -10, BLOOD) +
    farHerd([
      ["stag", 66, 160, 0.28],
      ["bison", 60, 286, 0.44],
    ]) +
    pigment(
      ear(300, 176, 1, -8) +
        ear(352, 190, 0.94, 12) +
        ear(258, 200, 0.84, -24) +
        ear(532, 110, 0.9, 52) +
        ear(520, 300, 0.86, 104) +
        teeth
          .map(([x, y, turn]) =>
            placed(
              x,
              y,
              1,
              turn - 90,
              patch(
                "M-24-16H24C22 6 10 26 0 34-10 26-22 6-24-16Z",
                "#5d5248",
                spray(-6, 4, 16, 22, CHALK, 0.9),
              ),
            ),
          )
          .join("") +
        bulk([curve], HIDE, { light: CLAY, shade: SOOT }) +
        reaper.paint,
    ) +
    fineLines(
      reaper.lines +
        stroke("M160 208Q140 130 200 60T330 18", 5, OCHRE) +
        dots(
          [
            [430, 226],
            [456, 246],
            [440, 270],
            [480, 220],
            [410, 250],
          ],
          5,
          HIDE,
        ) +
        dots(
          [
            [190, 262],
            [206, 278],
            [222, 294],
          ],
          6,
          CREAM,
        ) +
        strokes(
          [
            [472, 60, 30, -14],
            [490, 84, 34, -4],
          ],
          6,
          RED_OCHRE,
        ),
    )
  );
};

const stickInTheSoil = () => {
  const onion = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      limbs(
        [
          [
            [0, -40, 13],
            [-10, -84, 11],
            [-26, -112, 4],
          ],
          [
            [2, -40, 12],
            [10, -92, 10],
            [28, -124, 4],
          ],
          [
            [0, -40, 11],
            [0, -104, 5],
          ],
        ],
        HIDE,
      ) +
        strokes(
          [
            [-12, 38, -8, 24],
            [0, 42, 0, 26],
            [12, 38, 8, 24],
          ],
          5,
          BONE,
        ) +
        patch(
          "M0-48C10-28 46-22 46 8 46 34 20 44 0 44S-46 34-46 8C-46-22-10-28 0-48Z",
          CREAM,
          spray(-12, -4, 28, 30, CHALK, 1) + spray(16, 40, 44, 24, RUST, 0.9),
        ) +
        stroke("M-4-30Q-28 0-14 38M4-30Q28 0 14 38M0-32V40", 4, RUST),
    );
  return (
    spray(300, 110, 330, 140, "#f8e4a8", 0.6) +
    farHerd([
      ["stag", 520, 60, 0.32],
      ["stag", 460, 76, 0.22],
    ]) +
    hand(560, 160, 0.5, 8, BLOOD) +
    pigment(
      patch(
        "M-10 216C90 206 220 212 262 224 280 280 290 330 306 336 330 330 346 282 360 230 440 206 540 208 610 218V420H-10Z",
        SOOT,
        spray(120, 220, 170, 26, HIDE, 1) +
          spray(500, 220, 140, 26, HIDE, 1) +
          spray(300, 420, 330, 60, COAL, 0.8),
      ) +
        onion(76, 292, 0.86, -4) +
        onion(540, 294, 0.86, 6) +
        onion(414, 226, 1.12, 24) +
        limb(
          [
            [300, -20, 32],
            [302, 120, 34],
            [304, 280, 32],
            [306, 376, 8],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [294, -20, 9],
            [296, 120, 10],
            [299, 290, 9],
          ],
          RUST,
        ) +
        shaded(
          oval(302, 118, 78, 44, "#8d8073"),
          spray(276, 96, 60, 30, CHALK, 0.9) + spray(320, 154, 80, 26, SOOT, 0.8),
        ) +
        limb(
          [
            [300, 60, 34],
            [301, 106, 34],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [294, 60, 9],
            [295, 104, 9],
          ],
          RUST,
        ) +
        bulk(
          [
            [
              [92, -40, 82],
              [116, 60, 66],
              [160, 146, 50],
            ],
            [
              [156, 146, 50],
              [214, 178, 40],
              [270, 200, 30],
            ],
          ],
          COAL,
          { light: HIDE },
        ) +
        limb(
          [
            [266, 206, 18],
            [330, 208, 18],
          ],
          CREAM,
        ),
    ) +
    fineLines(
      bandsOn(
        [
          [106, 40, 0.3, 30],
          [114, 58, 0.35, 30],
          [122, 76, 0.4, 29],
        ],
        7,
        CREAM,
      ) +
        strokes(
          [
            [262, 186, 4, 12],
            [250, 180, 4, 12],
          ],
          4,
          CLAY,
        ) +
        dots(
          [
            [252, 108],
            [268, 136],
            [340, 136],
            [356, 110],
            [330, 92],
          ],
          5,
          SOOT,
        ) +
        dots(
          [
            [170, 290],
            [200, 340],
            [150, 370],
            [460, 350],
            [380, 380],
            [240, 390],
            [30, 380],
            [580, 390],
            [220, 260],
          ],
          5,
          CLAY,
        ) +
        grass(4, 212, COAL),
    )
  );
};

export const TECHS = {
  Hoe: { seed: 292, draw: hoeSwungHigh },
  Sickle: { seed: 293, draw: toothedSickle },
  "Digging Stick": { seed: 294, draw: stickInTheSoil },
};
