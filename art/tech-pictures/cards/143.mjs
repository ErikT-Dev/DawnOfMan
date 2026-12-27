import { rope } from "../crafts.mjs";
import { face } from "../figures.mjs";
import { stroke, spray, oval, pigment, COAL, CREAM, strokes, fineLines } from "../paint.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { townsman, coin } from "../trade_parts.mjs";
import { helmet, fighter, roundShield, spearAt } from "../realm_parts.mjs";

const roped = () => {
  const captives = [170, 300, 430].map((x, k) =>
    fighter(x, 246, 0.94, 1, {
      tunic: "#c8b490",
      trim: "#8a7454",
      skin: ["#a85a30", "#8a4420", "#b8683a"][k],
      hair: k === 1 ? "long" : "short",
      legs: [
        [
          [-12, -66, 28],
          [-14, -36, 20],
          [-16, -4, 15],
          [2, 0, 12],
        ],
        [
          [12, -66, 28],
          [14, -36, 20],
          [12, -4, 15],
          [30, 0, 12],
        ],
      ],
      arms: [
        [
          [26, -104],
          [28, -82],
        ],
        [
          [-14, -100],
          [22, -84],
        ],
      ],
    }),
  );
  const buyers = [
    [64, 1, "#2c8ab0"],
    [180, 1, "#d8a030"],
    [420, -1, "#8a3a8a"],
    [540, -1, "#c83020"],
  ].map(([x, look, robe], k) =>
    townsman(x, 452, 0.92, look, {
      robe,
      hair: k % 2 ? "bun" : "short",
      arms:
        k === 1
          ? [
              [
                [40, -150],
                [70, -186],
              ],
            ]
          : [
              [
                [30, -110],
                [44, -132],
              ],
            ],
    }),
  );
  const cord = [
    [20, 84],
    [100, 106],
    [172, 108],
    [236, 132],
    [302, 108],
    [366, 132],
    [432, 108],
    [500, 110],
    [590, 78],
  ];
  const band = rope(cord, 11, "#f0d8a0", "#7a4a20");
  return (
    spray(300, 130, 330, 170, "#e8a850", 0.9) +
    pigment(
      box(66, 246, 468, 30, "#c8843c", spray(300, 250, 230, 16, "#ffe0a0", 0.9), 10) +
        [100, 300, 500].map((x) => bar(x, 280, x, 410, 22, "#7a4a24")).join("") +
        captives.map(({ paint }) => paint).join("") +
        limb(
          cord.map(([x, y]) => [x, y, 17]),
          COAL,
        ) +
        band.paint +
        [170, 300, 430].map((x) => bar(x + 12, 166, x + 32, 170, 8, "#f0d8a0", 5)).join(""),
    ) +
    fineLines(captives.map(({ lines }) => lines).join("") + band.lines) +
    pigment(
      buyers.map(({ paint }) => paint).join("") +
        coin(300, 350, 24, "#e8b030", "#fff0a0", "") +
        coin(334, 376, 24, "#e8b030", "#fff0a0", ""),
    ) +
    fineLines(buyers.map(({ lines }) => lines).join(""))
  );
};

const draggedBlock = () => {
  const hauler = inPose("running", {
    at: [392, 206],
    size: 1,
    chest: [54, -42],
    head: [102, -62],
    skin: "#8a3c1c",
    light: "#e08a50",
    pelt: "#e8dcc0",
    hair: "short",
    arms: [
      [
        [70, 6],
        [30, 0],
      ],
      [
        [86, -10],
        [66, -44],
      ],
    ],
  });
  const line = [
    [226, 236],
    [320, 172],
    [430, 142],
    [466, 164],
  ];
  const cord = rope(line, 12, "#f4e0a8", "#7a4a20");
  return (
    spray(330, 200, 330, 200, "#fff0c0", 0.7) +
    `<g opacity=".62">${pigment(
      limbs(
        [
          [
            [92, 60, 40],
            [90, 120, 74],
            [84, 200, 66],
          ],
          [
            [72, 200, 34],
            [56, 330, 24],
          ],
          [
            [100, 200, 34],
            [122, 320, 24],
          ],
          [
            [110, 96, 28],
            [160, 78, 22],
            [196, 34, 18],
          ],
        ],
        "#3a1c10",
      ) +
        oval(94, 40, 27, 30, "#3a1c10") +
        stroke("M196 34C250-10 320 20 352 62", 8, "#3a1c10"),
    )}</g>` +
    pigment(
      inked("M-20 412 620 214V430H-20Z", "#a8642c", spray(300, 350, 300, 60, "#e8b060", 0.7), 12) +
        [
          [100, 366],
          [166, 346],
          [232, 325],
        ]
          .map(
            ([x, y]) =>
              oval(x, y, 21, 21, COAL) +
              oval(x, y, 15, 15, "#e8b878") +
              oval(x, y, 6, 6, "#8a5428"),
          )
          .join("") +
        placed(
          156,
          262,
          1,
          -17,
          box(
            -100,
            -76,
            200,
            152,
            "#e4e0d8",
            spray(-40, -40, 90, 60, "#ffffff", 1) + spray(60, 60, 90, 50, "#6a6460", 0.8),
            13,
          ) +
            bar(-20, -78, -20, 78, 11, "#f4e0a8", 7) +
            bar(-102, 0, 102, 0, 11, "#f4e0a8", 7),
        ) +
        hauler.paint +
        limb(
          line.map(([x, y]) => [x, y, 19]),
          COAL,
        ) +
        cord.paint,
    ) +
    fineLines(
      hauler.lines +
        cord.lines +
        strokes(
          [
            [520, 116, 10, 14],
            [540, 136, 6, 16],
          ],
          5,
          "#2c7a9a",
        ),
    )
  );
};

const heldByHair = () => {
  const victor = fighter(150, 398, 1.56, 1, {
    tunic: "#c8281a",
    trim: "#f8d860",
    skin: "#a85a30",
    cap: helmet("#f0b838", "#2c6ab0"),
    held: spearAt(-70, -60, -52, -224) + "",
    arms: [
      [
        [-40, -110],
        [-62, -142],
      ],
      [
        [58, -108],
        [110, -124],
      ],
    ],
  });
  const skin = "#e0a068";
  const enemy = face({
    at: [372, 196],
    size: 1.05,
    turn: -8,
    skin,
    light: "#ffe0b0",
    hair: "long",
  });
  const kneeling =
    rimmedLimbs(
      [
        [
          [366, 326, 46],
          [392, 382, 36],
          [320, 392, 24],
          [296, 384, 15],
        ],
        [
          [376, 320, 46],
          [434, 324, 38],
          [430, 386, 24],
          [456, 394, 15],
        ],
      ],
      skin,
      COAL,
      11,
    ) +
    inked(
      "M340 236C360 226 388 228 402 242L404 300 420 340H340L336 300Z",
      "#4c8a4c",
      spray(384, 260, 26, 50, "#c8f0a8", 0.6),
      10,
    ) +
    stroke("M340 302H404", 9, "#f0e0b0") +
    rimmedLimbs(
      [
        [
          [372, 250, 26],
          [402, 292, 22],
          [456, 276, 18],
        ],
      ],
      skin,
      COAL,
      9,
    ) +
    stroke("M432 268 440 296M444 264 452 292", 13, COAL) +
    stroke("M432 268 440 296M444 264 452 292", 7, "#fff0c0");
  return (
    spray(280, 200, 330, 210, "#fff0c8", 0.95) +
    pigment(
      roundShield(544, 350, 50, "#2c6a8a", CREAM) +
        roundShield(500, 372, 42, "#d8a030", "#7a2010") +
        roundShield(562, 262, 44, "#8a3a2a", "#f0d090") +
        spearAt(470, 390, 566, 160) +
        kneeling +
        enemy.paint,
    ) +
    fineLines(enemy.lines) +
    pigment(
      victor.paint +
        rimmedLimbs(
          [-16, -5, 6, 17].map((d) => [
            [326 + d, 186 + Math.abs(d) * 0.3, 11],
            [332 + d, 206, 10],
          ]),
          "#a85a30",
          COAL,
          6,
        ) +
        stroke("M326 180C318 152 334 142 344 128M340 180C340 162 354 156 362 140", 11, COAL),
    ) +
    fineLines(victor.lines)
  );
};

export const TECHS = {
  "Slave Market": { seed: 426, draw: roped },
  Slavery: { seed: 427, draw: draggedBlock },
  "War Capture": { seed: 428, draw: heldByHair },
};
