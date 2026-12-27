import { scallop } from "../crafts.mjs";
import { face } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb, limbs, within, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { bar } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";

const outOfThePool = () => {
  const skin = "#b8683a";
  const baby = "#f0b088";
  const mother = face({
    at: [236, 176],
    size: 1.2,
    skin,
    light: "#ffc890",
    hair: "long",
    turn: -12,
  });
  const midwife = townsman(520, 330, 1.1, -1, {
    robe: "#f4ecd8",
    trim: "#c8281a",
    skin: "#7a3c1c",
    hair: "bun",
    arms: [
      [
        [36, -124],
        [70, -136],
      ],
    ],
  });
  const ripple = (x, y, rx) => `M${x - rx} ${y}a${rx} ${rx * 0.2} 0 1 0 ${rx * 2} 0`;
  return (
    spray(330, 150, 250, 180, "#fff0c8", 1) +
    pigment(
      midwife.paint +
        rimmedLimbs(
          [
            [
              [216, 330, 92],
              [220, 270, 78],
              [226, 232, 74],
              [232, 208, 34],
            ],
          ],
          skin,
          COAL,
          11,
        ) +
        inked("M178 250C200 262 246 262 268 246L272 344H172Z", "#d8402c", "", 9) +
        mother.paint +
        rimmedLimbs(
          [
            [
              [336, 178, 21],
              [318, 206, 17],
              [330, 226, 13],
            ],
            [
              [368, 178, 21],
              [388, 204, 17],
              [376, 224, 13],
            ],
            [
              [352, 124, 38],
              [352, 160, 46],
            ],
            [
              [336, 122, 15],
              [312, 102, 12],
              [304, 84, 11],
            ],
            [
              [368, 122, 15],
              [394, 104, 12],
              [404, 86, 11],
            ],
          ],
          baby,
          COAL,
          10,
        ) +
        oval(352, 82, 35, 35, COAL) +
        oval(352, 82, 29, 29, baby) +
        fill("M338 56C346 44 362 46 368 58 358 54 348 54 338 56Z", COAL) +
        rimmedLimbs(
          [
            [
              [250, 236, 32],
              [290, 214, 27],
              [330, 156, 21],
            ],
            [
              [212, 244, 34],
              [280, 262, 28],
              [370, 164, 21],
            ],
          ],
          skin,
          COAL,
          9,
        ) +
        fill("M-10 314C100 296 470 296 612 314V420H-10Z", COAL) +
        fill("M-10 322C100 304 470 304 612 322V420H-10Z", "#2c8ac0") +
        spray(230, 350, 200, 40, "#a8e8f8", 0.8) +
        [
          [40, 402, 44, 24],
          [130, 412, 40, 20],
          [480, 410, 44, 22],
          [566, 400, 46, 26],
        ]
          .map(
            (at) =>
              oval(at[0], at[1], at[2] + 5, at[3] + 5, COAL) + stone(...at, "#7a6a5c", "#e0d0c0"),
          )
          .join(""),
    ) +
    fineLines(
      midwife.lines +
        mother.lines +
        stroke("M336 82q5 5 10 0M358 82q5 5 10 0", 4, COAL) +
        oval(352, 96, 7, 6, "#8a1c14") +
        stroke(ripple(222, 330, 74) + ripple(222, 338, 118) + ripple(222, 348, 166), 5, "#e0f8ff") +
        [
          [326, 250],
          [356, 262],
          [384, 246],
          [344, 284],
          [372, 290],
        ]
          .map(([x, y]) =>
            fill(
              `M${x} ${y - 11}C${x + 8} ${y} ${x + 6} ${y + 8} ${x} ${y + 8}S${x - 8} ${y} ${x} ${y - 11}Z`,
              "#2c8ac0",
            ),
          )
          .join(""),
    )
  );
};

const mouldyPoultice = () => {
  const skin = "#c87848";
  return (
    spray(260, 230, 330, 200, "#e8a850", 0.9) +
    pigment(
      inked(
        "M54-20H226C222 60 232 130 262 178 310 226 400 236 452 268 486 292 484 340 446 346L120 350C50 350 34 300 48 236 60 150 58 60 54-20Z",
        skin,
        spray(110, 90, 50, 130, "#ffd0a0", 0.8) + spray(330, 290, 170, 80, "#e82c1c", 1),
        14,
      ) +
        [
          [470, 306, 31, 29],
          [448, 272, 17, 16],
          [424, 258, 15, 14],
          [400, 248, 14, 13],
          [378, 240, 13, 12],
        ]
          .map(([x, y, rx, ry]) => oval(x, y, rx + 6, ry + 6, COAL) + oval(x, y, rx, ry, "#e0583c"))
          .join("") +
        fill("M474 296C492 290 504 300 502 312 488 318 476 312 474 296Z", "#f8dcc0") +
        inked(
          "M186 128 330 142C372 150 378 186 364 208L346 262C330 284 200 270 182 246 168 220 172 150 186 128Z",
          "#d89a50",
          spray(250, 180, 80, 50, "#f8d8a0", 0.9),
          13,
        ) +
        [
          [226, 170, 25, 17],
          [286, 200, 31, 20],
          [330, 172, 17, 13],
          [220, 226, 21, 14],
          [308, 246, 18, 11],
        ]
          .map(
            ([x, y, rx, ry]) =>
              oval(x, y, rx, ry, "#4c9a7a") + oval(x - 2, y - 2, rx * 0.6, ry * 0.6, "#a8e0c0"),
          )
          .join("") +
        [
          [216, 96, 196, 214, 170, 356],
          [330, 128, 316, 214, 330, 352],
        ]
          .map((at) =>
            rimmed(
              [
                [at[0], at[1], 25],
                [at[2], at[3], 25],
                [at[4], at[5], 25],
              ],
              "#f8f0dc",
              COAL,
              10,
            ),
          )
          .join("") +
        placed(
          500,
          116,
          1,
          -58,
          bar(-120, 0, -50, 0, 21, "#8a5028") +
            inked(
              "M-46-17H60C92-14 108 0 118 16 90 20 0 20-46 17Z",
              "#ff7a1c",
              spray(80, 4, 50, 18, "#fff0a0", 1),
              9,
            ),
        ) +
        placed(
          66,
          384,
          0.9,
          0,
          inked(
            "M-60 14V-14C-60-44 60-44 60-14V14Z",
            "#c8843c",
            oval(-20, -8, 14, 9, "#4c9a7a") + oval(24, -2, 17, 10, "#4c9a7a"),
            9,
          ),
        ),
    ) +
    fineLines(
      stroke(
        "M470 366q8-12 16 0t16 0M520 378q8-12 16 0t16 0M420 380q8-12 16 0t16 0",
        9,
        "#f8f0dc",
      ) +
        strokes(
          [
            [508, 250, 30, -14],
            [520, 284, 34, -2],
            [516, 330, 30, 12],
          ],
          7,
          "#ff5a3c",
        ),
    )
  );
};

const shellOverKnee = () => {
  const skin = "#a8542a";
  const shell = scallop(452, 92, 0.92, -128, "#f8b890", "#a8482a");
  const stream = [
    [396, 118, 34],
    [356, 142, 32],
    [326, 184, 36],
  ];
  return (
    spray(290, 240, 290, 190, "#f8e0b0", 0.8) +
    pigment(
      inked("M-20 372H620V430H-20Z", "#b89a78", "", 9) +
        rimmedLimbs(
          [
            [
              [-30, 356, 150],
              [120, 286, 134],
              [268, 226, 112],
            ],
            [
              [272, 232, 112],
              [330, 300, 88],
              [350, 384, 62],
            ],
            [
              [350, 384, 52],
              [420, 394, 40],
              [448, 396, 28],
            ],
          ],
          skin,
          COAL,
          14,
        ) +
        within(
          limbs(
            [
              [
                [-30, 356, 150],
                [120, 286, 134],
                [268, 226, 112],
              ],
            ],
            COAL,
          ),
          spray(140, 240, 130, 50, "#f0a870", 0.9),
        ) +
        inked("M-20 268C40 250 90 226 128 214L176 344C120 372 40 400-20 420Z", "#2c6a9a", "", 11) +
        rimmedLimbs(
          [
            [
              [620, 30, 60],
              [560, 50, 50],
              [510, 66, 46],
            ],
          ],
          "#e0a070",
        ) +
        scallop(452, 92, 1.03, -128, COAL).paint +
        shell.paint +
        rimmedLimbs(
          [-1, 0, 1].map((k) => [
            [512 + k * 4, 62 + k * 17, 19],
            [474 + k * 3, 72 + k * 16, 16],
          ]),
          "#e0a070",
        ) +
        inked(
          "M226 188 254 190 262 180 284 200 306 200 310 218 338 240 318 244 306 256 288 238 268 240 258 218 240 214Z",
          "#c81c14",
          spray(290, 226, 30, 18, "#ff8a70", 0.9),
          9,
        ) +
        limb(
          stream.map(([x, y, width]) => [x, y, width + 12]),
          "#145a8a",
        ) +
        limb(stream, "#6ac8f0") +
        inked("M448 372C444 330 548 330 544 372 540 398 452 398 448 372Z", "#c8643c", "", 9) +
        oval(496, 352, 40, 12, "#3a8a4c") +
        [
          [470, 344, -26],
          [496, 338, 0],
          [522, 344, 26],
        ]
          .map(([x, y, turn]) =>
            placed(x, y, 1, turn, inked("M0 8C-16-8-10-30 0-42 10-30 16-8 0 8Z", "#4c9a4c", "", 6)),
          )
          .join(""),
    ) +
    fineLines(
      shell.lines +
        stroke("M390 118Q352 142 330 178M376 134Q350 156 336 184", 5, "#ffffff") +
        [
          [354, 200],
          [380, 214],
          [300, 176],
          [276, 158],
          [372, 178],
          [396, 236],
          [384, 270],
        ]
          .map(([x, y]) =>
            fill(
              `M${x} ${y - 13}C${x + 10} ${y} ${x + 7} ${y + 10} ${x} ${y + 10}S${x - 10} ${y} ${x} ${y - 13}Z`,
              "#3a9ad8",
              `stroke="#145a8a" stroke-width="4"`,
            ),
          )
          .join(""),
    )
  );
};

export const TECHS = {
  "Water Birth": { seed: 453, draw: outOfThePool },
  "Infection Remedy": { seed: 454, draw: mouldyPoultice },
  "Cleaning Wounds": { seed: 455, draw: shellOverKnee },
};
