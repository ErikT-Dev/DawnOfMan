import { stone } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import { stroke, spray, oval, dots, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb, limbs, within, placed, around } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const pelt = (
  x,
  y,
  size,
  { coat, rim, fat = 1, tail, tip = coat, ear: earSize = 14 },
  more = "",
) => {
  const parts = [
    [
      [0, 50, 72 * fat],
      [0, 120, 90 * fat],
      [0, 190, 84 * fat],
      [0, 220, 60 * fat],
    ],
    [
      [-20, 70, 34 * fat],
      [-62, 62, 26 * fat],
      [-88, 82, 22 * fat],
    ],
    [
      [20, 70, 34 * fat],
      [62, 62, 26 * fat],
      [88, 82, 22 * fat],
    ],
    [
      [-20, 200, 38 * fat],
      [-58, 236, 28 * fat],
      [-72, 272, 22 * fat],
    ],
    [
      [20, 200, 38 * fat],
      [58, 236, 28 * fat],
      [72, 272, 22 * fat],
    ],
    [
      [0, 34, 50],
      [0, 8, 52],
    ],
    [
      [-20, -8, earSize],
      [-27, -28, earSize * 0.6],
    ],
    [
      [20, -8, earSize],
      [27, -28, earSize * 0.6],
    ],
  ];
  return placed(
    x,
    y,
    size,
    0,
    rimmed(tail, coat, rim, 9) +
      rimmed(tail.slice(-2), tip, rim, 9) +
      rimmedLimbs(parts, coat, rim, 9) +
      within(limbs(parts, COAL), more),
  );
};

const hungPelts = () => {
  const spots = around(9, 0, 130, 34, 74).concat(around(5, 0, 130, 12, 40), [
    [-60, 66],
    [60, 66],
    [-56, 238],
    [56, 238],
  ]);
  return (
    spray(300, 200, 330, 210, "#c98a3c", 0.7) +
    pigment(
      rimmed(
        [
          [-10, 44, 15],
          [300, 52, 17],
          [612, 40, 15],
        ],
        "#8c4a1c",
        COAL,
        8,
      ) +
        pelt(
          108,
          76,
          0.98,
          {
            coat: "#f0c878",
            rim: COAL,
            fat: 0.82,
            tail: [
              [0, 220, 26],
              [0, 252, 24],
              [0, 272, 20],
            ],
            tip: "#17100c",
            ear: 17,
          },
          dots(spots, 7, "#6a3414") + oval(0, 130, 10, 60, "#fbe8b8"),
        ) +
        pelt(
          302,
          78,
          1.12,
          {
            coat: "#3a1d12",
            rim: "#e8c890",
            fat: 1.12,
            tail: [
              [0, 220, 30],
              [0, 244, 22],
            ],
            ear: 26,
          },
          oval(0, 130, 24, 80, "#6a3a20") + oval(0, 22, 14, 14, "#a4704a"),
        ) +
        pelt(
          494,
          76,
          0.98,
          {
            coat: "#d8602a",
            rim: COAL,
            fat: 0.72,
            tail: [
              [0, 220, 26],
              [8, 270, 44],
              [0, 312, 34],
              [-4, 326, 14],
            ],
            tip: "#fbf4e2",
            ear: 20,
          },
          oval(0, 130, 13, 74, "#fbe0c0") +
            oval(0, 28, 12, 18, "#fbe0c0") +
            oval(-88, 82, 18, 16, "#17100c") +
            oval(88, 82, 18, 16, "#17100c") +
            oval(-72, 272, 14, 20, "#17100c") +
            oval(72, 272, 14, 20, "#17100c"),
        ) +
        [108, 302, 494]
          .map((x) =>
            rimmed(
              [
                [x, 34, 9],
                [x, 72, 8],
              ],
              "#f0dcb0",
              COAL,
              5,
            ),
          )
          .join(""),
    ) +
    fineLines(
      [
        [108, 82],
        [302, 88],
        [494, 82],
      ]
        .map(
          ([x, y], k) =>
            stroke(
              `M${x - 16} ${y} ${x - 7} ${y + 3}M${x + 16} ${y} ${x + 7} ${y + 3}`,
              5,
              k === 1 ? "#f0dcb0" : COAL,
            ) + oval(x, y + 22, 6, 5, k === 1 ? "#f0dcb0" : COAL),
        )
        .join(""),
    )
  );
};

const bonesByTheHearth = () => {
  const stones = around(13, 330, 128, 190, 62);
  const watcher = inPose("sitting", {
    at: [70, 176],
    size: 0.72,
    look: -1,
    skin: "#2a120a",
    light: "#7a3a1c",
    pelt: "#17100c",
    hair: "long",
    mark: "#b08860",
    arms: [
      [
        [36, -20],
        [54, -14],
      ],
      [
        [30, -30],
        [52, -28],
      ],
    ],
  });
  return (
    spray(330, 140, 280, 170, "#3a140a", 0.95) +
    pigment(
      watcher.paint +
        oval(330, 128, 178, 52, "#17100c") +
        rimmed(
          [
            [230, 142, 20],
            [330, 118, 22],
            [430, 100, 18],
          ],
          "#4a2414",
          "#17100c",
          6,
        ) +
        rimmed(
          [
            [240, 104, 18],
            [340, 134, 22],
            [430, 150, 16],
          ],
          "#4a2414",
          "#17100c",
          6,
        ) +
        stones
          .map(([x, y], k) => stone(x, y, 27, 20, COAL, k % 2 ? "#8c7a6a" : "#6a5a50"))
          .join("") +
        rimmedLimbs(
          [
            [
              [300, 330, 36],
              [420, 300, 34],
              [530, 250, 40],
            ],
            [
              [292, 318, 40],
              [276, 306, 36],
            ],
            [
              [296, 344, 40],
              [286, 360, 36],
            ],
            [
              [528, 246, 44],
              [530, 222, 36],
            ],
            [
              [540, 252, 44],
              [562, 262, 34],
            ],
          ],
          "#f4e8cc",
          COAL,
          11,
        ) +
        inked(
          "M58 340C50 262 98 214 158 214S266 262 256 338C226 352 206 334 186 344 164 354 142 334 118 346 96 354 78 334 58 340Z",
          "#f4e8cc",
          spray(200, 330, 90, 50, "#a4703c", 0.8),
          11,
        ) +
        oval(112, 312, 29, 27, COAL) +
        oval(204, 312, 29, 27, COAL) +
        stroke("M158 218 146 238 172 252 152 272 162 286", 9, COAL) +
        stroke("M172 252 204 246 218 258", 8, COAL),
    ) +
    fineLines(
      watcher.lines +
        strokes(
          [
            [384, 292, 12, 30],
            [402, 288, 12, 30],
            [420, 282, 12, 30],
            [446, 274, 12, 30],
            [464, 268, 12, 28],
          ],
          6,
          "#8c2a17",
        ) +
        dots(
          [
            [280, 124],
            [320, 130],
            [366, 122],
            [404, 118],
            [342, 112],
          ],
          6,
          "#e86a28",
        ) +
        stroke("M84 300Q92 260 120 242", 6, "#fffaf0") +
        strokes(tufts(3, 14, 250, 372, 280, 24, 14, 4), 5, "#5a2814"),
    )
  );
};

const spearForTheBoy = () => {
  const elder = inPose("standing", {
    at: [176, 246],
    size: 1.06,
    skin: "#7a2c18",
    light: "#c8683c",
    pelt: "#17100c",
    hair: "long",
    hairColour: "#f4ecd8",
    mark: "#f4e0b8",
    arms: [
      [
        [50, -50],
        [98, -70],
      ],
      [
        [44, -26],
        [100, -20],
      ],
    ],
  });
  const boy = inPose("standing", {
    at: [406, 304],
    size: 0.66,
    look: -1,
    skin: "#b0542c",
    light: "#f0a060",
    pelt: "#e8a830",
    hair: "short",
    arms: [
      [
        [48, -96],
        [112, -128],
      ],
      [
        [52, -64],
        [114, -70],
      ],
    ],
  });
  const shield = (x, y, colour) =>
    oval(x, y, 44, 54, COAL) + oval(x, y, 36, 46, colour) + oval(x, y, 15, 19, COAL);
  return (
    spray(300, 210, 290, 220, "#c89c60", 0.75) +
    pigment(
      shield(540, 190, "#a4281a") +
        rimmed(
          [
            [490, 92, 7],
            [540, 98, 17],
            [590, 92, 7],
          ],
          "#e8d8b0",
          COAL,
          6,
        ) +
        rimmed(
          [
            [498, 88, 13],
            [482, 62, 10],
            [492, 36, 5],
          ],
          "#c89c58",
          COAL,
          6,
        ) +
        rimmed(
          [
            [582, 88, 13],
            [598, 62, 10],
            [588, 36, 5],
          ],
          "#c89c58",
          COAL,
          6,
        ) +
        elder.paint +
        boy.paint +
        rimmed(
          [
            [306, 70, 13],
            [308, 398, 12],
          ],
          "#d8a050",
          COAL,
          8,
        ) +
        inked(
          "M306 4C336 40 334 66 314 88H298C278 66 276 40 306 4Z",
          "#5a6a78",
          spray(296, 40, 14, 40, "#d8e4ec", 0.9),
          8,
        ) +
        rimmed(
          [
            [292, 90, 13],
            [322, 96, 13],
          ],
          "#c8281a",
          COAL,
          5,
        ) +
        rimmed(
          [
            [322, 110, 9],
            [336, 140, 14],
            [330, 164, 5],
          ],
          "#c8281a",
          COAL,
          5,
        ) +
        limb(
          [
            [260, 172, 18],
            [300, 168, 18],
          ],
          "#7a2c18",
        ) +
        limb(
          [
            [264, 226, 18],
            [302, 224, 18],
          ],
          "#7a2c18",
        ) +
        limb(
          [
            [344, 222, 14],
            [316, 218, 14],
          ],
          "#b0542c",
        ) +
        limb(
          [
            [346, 260, 14],
            [316, 258, 14],
          ],
          "#b0542c",
        ) +
        limb(
          [
            [30, 400, 9],
            [300, 402, 11],
            [570, 400, 9],
          ],
          "#5a3418",
        ),
    ) +
    fineLines(
      elder.lines +
        boy.lines +
        strokes(
          [
            [170, 196, 24, 8],
            [172, 210, 24, 8],
          ],
          5,
          "#f0a888",
        ) +
        dots(around(10, 540, 190, 27, 34), 4, "#f4e8cc"),
    )
  );
};

export const TECHS = {
  "Animal Skins": { seed: 286, draw: hungPelts },
  Cannibalism: { seed: 287, draw: bonesByTheHearth },
  "Warrior Culture": { seed: 288, draw: spearForTheBoy },
};
