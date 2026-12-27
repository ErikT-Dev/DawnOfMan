import { face } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import { stroke, spray, oval, dots, pigment, COAL, CREAM, fineLines } from "../paint.mjs";
import { placed, around } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { bar, box, puffs } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";

const roastSwan = () => {
  const cook = townsman(520, 398, 0.98, -1, {
    robe: "#f4f0e4",
    trim: "#c83020",
    skin: "#a85a30",
    hair: "short",
    cap:
      puffs(
        [
          [-22, -232, 20],
          [4, -244, 24],
          [28, -232, 20],
        ],
        "#ffffff",
      ) + box(-28, -226, 64, 18, "#ffffff", "", 6),
    arms: [
      [
        [36, -116],
        [66, -100],
      ],
    ],
  });
  const roast = "#c8641c";
  const feather = (x, y, toX, toY) => [
    [x, y, 30],
    [(x + toX) / 2, (y + toY) / 2 - 8, 26],
    [toX, toY, 12],
  ];
  return (
    spray(250, 210, 270, 200, "#fff4d8", 0.8) +
    pigment(
      cook.paint +
        oval(236, 338, 226, 40, COAL) +
        oval(236, 332, 216, 32, "#e8b838") +
        oval(236, 326, 186, 22, "#8a5a14") +
        puffs(
          [40, 74, 110, 360, 396, 430].map((x, k) => [x, 324 + (k % 2) * 8, 19]),
          "#4c9a3c",
        ) +
        rimmedLimbs(
          [
            [
              [120, 262, 60],
              [90, 180, 42],
              [116, 110, 34],
              [92, 62, 32],
            ],
            [
              [92, 60, 38],
              [70, 64, 32],
            ],
          ],
          "#fbf6ea",
          COAL,
          13,
        ) +
        inked("M58 52 14 74 60 84Z", "#e8781c", "", 7) +
        inked(
          "M92 262C104 190 200 178 280 196 340 206 380 220 410 200 412 260 370 328 250 328 150 330 92 318 92 262Z",
          roast,
          spray(200, 220, 130, 50, "#ffd890", 1) + spray(250, 320, 160, 40, "#5a1c08", 0.9),
          12,
        ) +
        rimmedLimbs(
          [feather(370, 224, 436, 150), feather(356, 214, 402, 128), feather(334, 210, 364, 122)],
          "#fbf6ea",
        ) +
        rimmedLimbs(
          [
            [
              [180, 240, 40],
              [240, 236, 54],
              [314, 262, 24],
            ],
          ],
          "#e08a34",
        ) +
        [
          [146, 326],
          [206, 334],
          [268, 334],
          [328, 326],
        ]
          .map(
            ([x, y]) =>
              oval(x, y, 17, 16, COAL) +
              oval(x, y, 12, 11, "#d8281c") +
              spray(x - 4, y - 5, 7, 7, "#fff", 0.9),
          )
          .join("") +
        bar(236, 374, 236, 392, 64, "#e8b838"),
    ) +
    fineLines(
      cook.lines +
        oval(88, 56, 6, 6, COAL) +
        stroke("M200 232C230 224 260 232 290 250M206 248C230 244 250 250 270 260", 5, "#8a3a10") +
        stroke("M200 170C188 150 212 136 200 112M256 172C244 150 268 136 256 108", 6, "#a89a88") +
        dots(
          tufts(6, 26, 130, 206, 240, 80, 0, 0).map(([x, y]) => [x, y]),
          3,
          "#4c6a1c",
        ),
    )
  );
};

const onTheCouch = () => {
  const skin = "#b8683a";
  const cat = "#e8b040";
  const lady = face({ at: [176, 128], size: 1.15, skin, light: "#ffc890", hair: "bun" });
  const servant = townsman(66, 330, 0.98, 1, {
    robe: "#e8dcc0",
    trim: "#5a8a34",
    skin: "#7a3c1c",
    hair: "short",
    arms: [
      [
        [36, -160],
        [54, -196],
      ],
    ],
  });
  return (
    spray(320, 180, 300, 180, "#ffd890", 0.85) +
    pigment(
      servant.paint +
        bar(116, 140, 128, 62, 9, "#d8a030", 7) +
        rimmedLimbs(
          [-62, -34, -6, 22, 50].map((turn) => [
            [128, 60, 14],
            [
              128 + Math.sin((turn * Math.PI) / 180) * 36,
              60 - Math.cos((turn * Math.PI) / 180) * 32,
              23,
            ],
            [
              128 + Math.sin((turn * Math.PI) / 180) * 62,
              60 - Math.cos((turn * Math.PI) / 180) * 54,
              16,
            ],
          ]),
          "#f8f0d8",
        ) +
        bar(150, 330, 150, 384, 20, "#d8a030") +
        bar(500, 330, 500, 384, 20, "#d8a030") +
        inked(
          "M118 206C104 180 142 168 152 196L160 268H520C552 268 552 338 520 338H146C118 338 122 260 118 206Z",
          "#8a2a7a",
          spray(300, 280, 200, 30, "#e890d0", 0.8),
          12,
        ) +
        inked("M150 214C160 184 226 190 232 220L226 266H156Z", "#f0c030", "", 8) +
        rimmedLimbs(
          [
            [
              [194, 184, 60],
              [240, 238, 62],
              [310, 242, 66],
            ],
            [
              [310, 240, 62],
              [380, 222, 46],
              [436, 248, 34],
            ],
          ],
          "#2c9ab0",
        ) +
        bar(434, 248, 474, 256, 17, skin) +
        lady.paint +
        rimmedLimbs(
          [
            [
              [206, 182, 26],
              [250, 200, 21],
              [282, 150, 16],
            ],
          ],
          skin,
        ) +
        inked(
          "M258 88H316C314 118 302 128 294 130V150H304V158H270V150H280V130C270 126 260 114 258 88Z",
          "#f0c030",
          spray(276, 100, 14, 14, "#fff8d0", 1),
          8,
        ) +
        oval(287, 88, 25, 6, "#8a1c2c") +
        rimmedLimbs(
          [
            [
              [510, 336, 58],
              [514, 280, 52],
              [500, 226, 38],
            ],
            [
              [492, 280, 26],
              [478, 330, 20],
              [476, 384, 18],
            ],
            [
              [516, 290, 26],
              [506, 336, 20],
              [506, 386, 18],
            ],
            [
              [522, 350, 58],
              [530, 378, 34],
              [500, 390, 18],
            ],
            [
              [500, 216, 42],
              [478, 224, 26],
            ],
            [
              [544, 374, 14],
              [580, 340, 14],
              [574, 290, 12],
            ],
          ],
          cat,
          COAL,
          11,
        ) +
        oval(514, 192, 13, 13, COAL) +
        oval(514, 194, 8, 8, cat) +
        bar(488, 252, 524, 244, 9, "#d8281c", 5) +
        dots(
          [
            [520, 220],
            [508, 274],
            [530, 278],
            [518, 300],
            [536, 318],
            [518, 332],
            [542, 346],
            [526, 362],
            [500, 300],
            [576, 320],
          ],
          6,
          COAL,
        ),
    ) +
    fineLines(
      servant.lines +
        lady.lines +
        oval(492, 212, 6, 5, CREAM) +
        oval(491, 212, 3, 4, COAL) +
        stroke("M496 220 486 236", 4, COAL) +
        oval(468, 222, 5, 4, COAL) +
        stroke("M240 214C280 232 320 226 372 208M250 250C300 262 350 246 420 252", 5, "#0c4a5a") +
        dots(around(7, 180, 172, 22, 9, 0.2, 3), 5, "#f8d860"),
    )
  );
};

const highWig = () => {
  const skin = "#e8b890";
  const lady = face({
    at: [276, 164],
    size: 1.12,
    turn: -9,
    skin,
    light: "#fff0d8",
    hair: "short",
    hairColour: "#f0ece4",
    mark: "#e8a080",
  });
  const bearer = (x, size, robe) =>
    townsman(x, 398, size, 1, {
      robe,
      hair: "short",
      arms: [
        [
          [34, -84],
          [58, -70],
        ],
      ],
    });
  const bearers = [bearer(46, 0.7, "#2c7a9a"), bearer(118, 0.7, "#5a8a34")];
  return (
    spray(290, 190, 280, 220, "#f0b050", 0.95) +
    pigment(
      inked(
        "M244 226C200 260 160 330 60 344 40 372 60 400 90 402H376C366 330 330 270 306 226Z",
        "#a81c3c",
        spray(270, 300, 80, 90, "#ff7a90", 0.8),
        13,
      ) +
        inked("M276 250C256 300 246 350 240 402H330C326 340 306 290 276 250Z", "#f8d870", "", 8) +
        bearers.map(({ paint }) => paint).join("") +
        rimmedLimbs(
          [
            [
              [274, 196, 24],
              [274, 226, 52],
              [276, 262, 40],
            ],
          ],
          "#a81c3c",
        ) +
        bar(272, 186, 274, 206, 20, skin, 7) +
        puffs(
          [
            [238, 150, 22],
            [230, 116, 27],
            [276, 110, 30],
            [240, 78, 29],
            [282, 70, 28],
            [262, 40, 27],
            [232, 178, 16],
          ],
          "#f0ece4",
        ) +
        lady.paint +
        puffs(
          [
            [252, 134, 17],
            [282, 126, 17],
            [236, 156, 14],
          ],
          "#f0ece4",
          "#b8b0a0",
          4,
        ) +
        placed(
          262,
          22,
          0.62,
          0,
          inked("M-40 14H40L50-34 22-12 0-46-22-12-50-34Z", "#f8d040", "", 9),
        ) +
        rimmedLimbs(
          [
            [
              [284, 224, 30],
              [336, 262, 24],
              [398, 226, 20],
            ],
          ],
          "#a81c3c",
        ) +
        bar(400, 226, 432, 208, 19, "#f4ecd8") +
        rimmedLimbs(
          [
            [
              [428, 188, 26],
              [424, 146, 46],
              [430, 108, 34],
            ],
            [
              [412, 180, 20],
              [398, 226, 12],
            ],
          ],
          "#7a5434",
        ) +
        inked("M434 92 462 106 440 116Z", "#f0c030", "", 6) +
        inked("M408 130C396 160 402 190 410 206 430 190 430 150 424 132Z", "#4a2c1c", "", 6),
    ) +
    fineLines(
      bearers.map(({ lines }) => lines).join("") +
        lady.lines +
        oval(438, 100, 6, 6, "#f8e060") +
        oval(439, 100, 3, 3, COAL) +
        stroke("M426 134 442 130M426 148 444 144M428 162 442 160", 4, "#e8d0a0") +
        dots(around(8, 274, 206, 26, 12, 0, 3.4), 5.5, "#ffffff") +
        [
          [230, 112],
          [282, 104],
          [242, 74],
          [284, 66],
        ]
          .map(([x, y]) => stroke(`M${x - 12} ${y}a12 12 0 1 1 12 12`, 5, "#a8a090"))
          .join("") +
        dots(
          [
            [262, 92],
            [258, 56],
          ],
          7,
          "#2c7ac0",
        ),
    )
  );
};

export const TECHS = {
  "Culinary Art": { seed: 429, draw: roastSwan },
  Luxury: { seed: 430, draw: onTheCouch },
  Aristocracy: { seed: 431, draw: highWig },
};
