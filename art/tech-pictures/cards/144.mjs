import { ground } from "../background.mjs";
import { face, person } from "../figures.mjs";
import { tufts, fur } from "../fur.mjs";
import { stroke, fill, spray, oval, hand, dots, pigment, fineLines } from "../paint.mjs";
import { COAL, SOOT, HIDE, BLOOD, OCHRE, STRAW, BONE, CREAM, CHALK } from "../palette.mjs";
import { patch, bulk, softly, farHerd, bandsOn } from "../patches.mjs";
import { limb, limbs, within, placed, around } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { townsman } from "../trade_parts.mjs";
import { bar, box, puffs } from "../workshop_parts.mjs";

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
  const SKIN = "#1c100b";
  const behind = [
    [
      [338, 240, 48],
      [440, 252, 38],
      [520, 278, 22],
      [558, 280, 13],
    ],
    [
      [236, 186, 28],
      [184, 218, 23],
      [186, 256, 18],
    ],
  ];
  const noble = [
    [
      [336, 236, 60],
      [286, 214, 54],
      [240, 180, 54],
    ],
    [
      [238, 172, 26],
      [232, 148, 24],
    ],
    [
      [338, 230, 52],
      [430, 204, 40],
      [500, 252, 23],
      [540, 250, 14],
    ],
  ];
  const raised = [
    [
      [252, 186, 27],
      [308, 194, 22],
      [350, 148, 15],
    ],
  ];
  const head = face({ at: [240, 116], size: 1.08, skin: "#2a150d", light: "#a4522c", hair: "bun" });
  const skirt = limb(
    [
      [318, 232, 66],
      [372, 224, 58],
      [414, 214, 50],
    ],
    OCHRE,
  );
  const couch =
    "M112 214C120 190 150 190 166 214 176 244 200 262 260 264 360 266 480 268 566 274 590 282 588 318 572 330 440 338 270 338 142 334 112 320 104 260 112 214Z";
  const servant = person({
    size: 0.74,
    seed: 9,
    skin: "#d8944a",
    light: "#f0c88a",
    shade: HIDE,
    mark: BLOOD,
    pelt: CREAM,
    hair: "short",
    hip: [52, 268],
    chest: [54, 206],
    head: [64, 152],
    legs: [
      [
        [40, 318],
        [38, 370],
        [58, 378],
      ],
      [
        [66, 318],
        [68, 370],
        [88, 378],
      ],
    ],
    arms: [
      [
        [88, 206],
        [104, 166],
      ],
      [
        [84, 226],
        [108, 194],
      ],
    ],
  });
  const plume = (turn, long) =>
    placed(
      128,
      96,
      1,
      turn,
      fill(`M0 0C-17-24-18 ${-long + 14} 0 ${-long} 18 ${-long + 14} 17-24 0 0Z`, CREAM) +
        fill(
          `M-13 ${-long + 24}C-10 ${-long + 4} 10 ${-long + 4} 13 ${-long + 24} 4 ${-long + 30}-4 ${-long + 30}-13 ${-long + 24}Z`,
          COAL,
        ),
    );
  const cat = [
    [
      [300, 374, 40],
      [368, 366, 44],
      [430, 368, 46],
    ],
    [
      [300, 366, 34],
      [272, 344, 34],
    ],
    [
      [272, 344, 36],
      [252, 350, 22],
    ],
    [
      [316, 384, 20],
      [272, 392, 15],
      [240, 394, 12],
    ],
    [
      [430, 382, 28],
      [398, 394, 15],
      [372, 396, 12],
    ],
    [
      [446, 366, 14],
      [500, 384, 11],
      [548, 366, 11],
      [560, 348, 8],
    ],
  ];
  return (
    spray(330, 150, 290, 170, "#c8763a", 0.8) +
    farHerd(
      [
        ["bison", 452, 58, 0.6],
        ["bison", 534, 74, 0.45],
      ],
      "#d08a50",
      0.6,
    ) +
    hand(560, 170, 0.5, 12, OCHRE) +
    pigment(
      ground(398, "#3a140c") +
        stroke("M150 330 144 372M552 328 560 366", 15, STRAW) +
        patch(
          couch,
          CREAM,
          spray(340, 336, 280, 44, "#8a5a34", 0.95) + spray(140, 200, 40, 40, CHALK, 0.8),
        ),
    ) +
    fineLines(
      within(
        fill(couch, COAL),
        fur(31, 46, 116, 280, 460, 50, 1, 13, 2.8, ["#8a5a34", BONE]) +
          dots(
            [
              [136, 250],
              [150, 284],
              [196, 290],
              [240, 306],
              [292, 292],
              [344, 312],
              [398, 296],
              [452, 314],
              [506, 298],
              [548, 312],
              [172, 312],
            ],
            7,
            SOOT,
          ),
      ),
    ) +
    pigment(
      limbs(behind, "#4a2010") +
        softly(noble, STRAW, 12) +
        bulk(noble, SKIN, { light: "#6a3018", shade: COAL }) +
        skirt +
        head.paint +
        softly(raised, "#d8944a", 10) +
        limbs(raised, SKIN) +
        patch(
          "M330 92C348 98 374 96 390 86 388 112 376 132 356 152 346 160 340 154 344 144 340 128 334 110 330 92Z",
          CHALK,
          spray(376, 130, 26, 34, "#a4744a", 0.8),
        ) +
        stroke("M108 236 126 92", 8, STRAW) +
        [-64, -32, 0, 32, 64].map((turn, k) => plume(turn, 82 - Math.abs(k - 2) * 6)).join("") +
        servant.paint +
        softly(cat, "#3a140c", 12) +
        bulk(cat, OCHRE, { light: STRAW, shade: HIDE }) +
        fill("M262 330 262 314 276 326ZM280 326 292 314 292 332Z", OCHRE),
    ) +
    fineLines(
      servant.lines +
        head.lines +
        within(skirt, fur(7, 46, 280, 180, 170, 90, 10, 4, 2.6, [SOOT, HIDE])) +
        bandsOn(
          [
            [262, 198, 2.3, 20],
            [274, 206, 2.2, 20],
            [286, 213, 2.1, 20],
            [470, 230, 2.4, 11],
            [480, 238, 2.4, 11],
            [326, 176, 0.8, 9],
            [334, 167, 0.8, 9],
          ],
          4.6,
        ) +
        dots(
          [
            [214, 154],
            [222, 162],
            [234, 166],
            [246, 163],
            [255, 156],
          ],
          4.8,
          CHALK,
        ) +
        stroke("M334 102C350 108 372 106 386 98", 5, BLOOD) +
        dots(
          Array.from({ length: 30 }, (unused, k) => [
            302 + (k % 10) * 15 + (k % 3) * 3,
            354 + Math.floor(k / 10) * 11 + (k % 2) * 4,
          ]),
          3.3,
          COAL,
        ) +
        dots(
          [
            [480, 377],
            [500, 383],
            [520, 379],
            [540, 369],
            [554, 354],
            [282, 338],
          ],
          3,
          COAL,
        ) +
        oval(260, 343, 4, 3, CREAM) +
        dots([[259, 343]], 2.2, COAL) +
        fill("M240 348 248 344 248 352Z", COAL) +
        dots(
          Array.from({ length: 9 }, (unused, k) => [430 + k * 15, 118 + (k % 2) * 11]),
          3.4,
          STRAW,
        ),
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
