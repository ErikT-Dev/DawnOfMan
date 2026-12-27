import { stagAt } from "../background.mjs";
import { painted, lined } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, CREAM, fineLines } from "../paint.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const toddlersPassed = () => {
  const toddler = (x, y, size, look, skin, pelt, isWalking) =>
    placed(
      x,
      y,
      size,
      0,
      rimmedLimbs(
        [
          [
            [0, 0, 34],
            [0, -26, 32],
          ],
          [[-8, 6, 16], isWalking ? [-20, 30, 13] : [-14, 28, 13]],
          [[8, 6, 16], isWalking ? [16, 32, 13] : [14, 28, 13]],
          [
            [-10, -24, 13],
            [-32, -40, 10],
          ],
          [
            [10, -24, 13],
            [34, -38, 10],
          ],
        ],
        skin,
        COAL,
        6,
      ) +
        limb(
          [
            [0, 0, 36],
            [0, 8, 38],
          ],
          pelt,
        ) +
        oval(2, -62, 28, 28, COAL) +
        oval(4, -58, 21, 21, skin) +
        dots(
          [
            [2, -60],
            [15, -60],
          ],
          3.6,
          COAL,
        ) +
        stroke("M4-49Q9-45 14-49", 3.4, COAL),
      look,
    );
  const woman = (x, y, size, look, skin, light, pelt, arms, hair) =>
    inPose("sitting", { at: [x, y], size, look, skin, light, pelt, hair, arms });
  const women = [
    woman(
      200,
      118,
      0.62,
      -1,
      "#17100c",
      "#8c4a2c",
      "#f4e8cc",
      [
        [
          [-40, -30],
          [-60, -60],
        ],
        [
          [40, -40],
          [84, -30],
        ],
      ],
      "bun",
    ),
    woman(
      400,
      118,
      0.62,
      1,
      "#7a2414",
      "#e08a50",
      "#17100c",
      [
        [
          [-40, -30],
          [-60, -60],
        ],
        [
          [40, -40],
          [84, -30],
        ],
      ],
      "long",
    ),
    woman(
      90,
      296,
      0.98,
      1,
      "#7a2414",
      "#e08a50",
      "#1f6a70",
      [
        [
          [60, -84],
          [108, -76],
        ],
        [
          [62, -46],
          [112, -42],
        ],
      ],
      "long",
    ),
    woman(
      510,
      296,
      0.98,
      -1,
      "#17100c",
      "#8c4a2c",
      "#f0c040",
      [
        [
          [60, -84],
          [108, -76],
        ],
        [
          [62, -46],
          [112, -42],
        ],
      ],
      "bun",
    ),
  ];
  return (
    spray(300, 220, 300, 200, "#f8c888", 0.7) +
    pigment(
      painted(women) +
        toddler(300, 128, 0.7, 1, "#e8a860", "#a4281a", false) +
        toddler(226, 268, 0.95, -1, "#e8a860", "#f4e8cc", false) +
        toddler(374, 268, 0.95, 1, "#c2703c", "#a4281a", false) +
        toddler(300, 356, 0.95, 1, "#e8c890", "#4e7a34", true),
    ) +
    fineLines(
      lined(women) +
        stroke(
          "M262 338C250 330 246 318 246 306M340 338C352 330 356 318 356 306M240 312 246 304 254 311M348 311 356 304 362 312",
          5,
          "#a4281a",
        ),
    )
  );
};

const fourCrafts = () => {
  const quarter = (from, colour) => {
    const at = (angle) => `${300 + Math.cos(angle) * 282} ${204 + Math.sin(angle) * 196}`;
    return fill(
      `M300 204L${at(from)}A282 196 0 0 1 ${at(from + Math.PI / 2)}Z`,
      colour,
      `stroke="${COAL}" stroke-width="9"`,
    );
  };
  const worker = (x, y, look, skin, light, pelt, arms, hair) =>
    inPose("sitting", { at: [x, y], size: 0.7, look, skin, light, pelt, arms, hair });
  const people = [
    worker(
      252,
      148,
      -1,
      "#8c2a17",
      "#e08a50",
      "#17100c",
      [
        [
          [50, -60],
          [98, -40],
        ],
        [
          [56, -34],
          [98, -10],
        ],
      ],
      "bun",
    ),
    worker(
      348,
      148,
      1,
      "#17100c",
      "#8c4a2c",
      "#a4281a",
      [
        [
          [50, -84],
          [104, -72],
        ],
        [
          [-6, -52],
          [44, -70],
        ],
      ],
      "short",
    ),
    worker(
      252,
      330,
      -1,
      "#17100c",
      "#8c4a2c",
      "#f4e8cc",
      [
        [
          [50, -70],
          [96, -60],
        ],
        [
          [56, -34],
          [98, -14],
        ],
      ],
      "long",
    ),
    worker(
      348,
      330,
      1,
      "#8c2a17",
      "#e08a50",
      "#f0c040",
      [
        [
          [50, -60],
          [94, -34],
        ],
        [
          [56, -34],
          [90, -6],
        ],
      ],
      "short",
    ),
  ];
  return (
    pigment(
      quarter(Math.PI, "#e8a838") +
        quarter(-Math.PI / 2, "#5a9a94") +
        quarter(Math.PI / 2, "#d8683c") +
        quarter(0, "#a8b45c") +
        painted(people) +
        inked(
          "M126 92H168L162 108C186 118 188 148 164 160H130C106 148 108 118 132 108Z",
          "#c2401c",
          spray(136, 124, 16, 18, "#f8b080", 0.8),
          6,
        ) +
        inked("M108 166H186V178H108Z", "#5a2814", "", 5) +
        rimmed(
          [
            [424, 40, 8],
            [452, 66, 10],
            [456, 100, 11],
            [446, 134, 10],
            [416, 156, 8],
          ],
          "#8c4a1c",
          COAL,
          6,
        ) +
        rimmedLimbs(
          [
            [
              [128, 244, 9],
              [128, 372, 9],
            ],
            [
              [180, 244, 9],
              [180, 372, 9],
            ],
            [
              [116, 252, 9],
              [192, 252, 9],
            ],
          ],
          "#5a2814",
          COAL,
          5,
        ) +
        fill("M134 260H174V340H134Z", "#f4e8cc") +
        inked("M396 322H460C460 350 450 362 428 362S396 350 396 322Z", "#e8dcc8", "", 6) +
        rimmed(
          [
            [432, 330, 11],
            [416, 292, 11],
          ],
          "#8c5a2c",
          COAL,
          5,
        ) +
        limbs(
          [
            [
              [500, 330, 6],
              [496, 270, 5],
            ],
            [
              [500, 306, 5],
              [520, 284, 13],
              [530, 268, 4],
            ],
            [
              [500, 312, 5],
              [480, 292, 13],
              [470, 276, 4],
            ],
          ],
          "#2e4a1c",
        ),
    ) +
    fineLines(
      lined(people) +
        stroke("M424 40 386 100 416 156M380 100H470", 4, CREAM) +
        fill("M468 90 490 100 468 110Z", CREAM) +
        stroke("M116 128 128 138 140 128 152 138 164 128 176 138", 5, CREAM) +
        stroke("M136 274H172M136 290H172M136 306H172M136 322H172", 5, "#a4281a"),
    )
  );
};

const joinedAtShoulder = () => {
  const woman = inPose("front", {
    at: [206, 252],
    size: 1.04,
    skin: "#a4401c",
    light: "#f0a868",
    pelt: "#f0c040",
    hair: "long",
    skirt: 1.15,
    arms: [
      [
        [-60, -30],
        [-14, -10],
      ],
      [
        [70, -58],
        [92, -52],
      ],
    ],
  });
  const man = inPose("front", {
    at: [396, 252],
    size: 1.04,
    skin: "#e8a860",
    light: "#fbe0a8",
    mark: "#a4281a",
    eye: "#fff",
    pelt: "#17100c",
    hair: "short",
    arms: [
      [
        [-70, -58],
        [-92, -52],
      ],
      [
        [62, -40],
        [92, -84],
      ],
    ],
  });
  return (
    fill("M-10-10H300V420H-10Z", "#120c0a", `opacity=".6"`) +
    spray(210, 200, 170, 220, "#a4562c", 0.7) +
    spray(430, 200, 260, 280, "#f0b850", 0.95) +
    pigment(
      woman.paint +
        man.paint +
        inked("M96 246H188C190 290 176 306 142 306S94 290 96 246Z", "#c2905c", "", 7) +
        [
          [112, 238],
          [134, 232],
          [156, 233],
          [174, 240],
          [144, 220],
          [124, 222],
        ]
          .map(
            ([x, y], k) =>
              oval(x, y, 13, 12, COAL) + oval(x, y, 9, 8, k % 2 ? "#e0402c" : "#8cb040"),
          )
          .join("") +
        rimmed(
          [
            [494, 410, 11],
            [490, 40, 10],
          ],
          "#5a2814",
          COAL,
          6,
        ) +
        inked("M490-8 512 34 490 62 468 34Z", "#d8d4cc", "", 6) +
        stagAt(546, 330, 0.36, "#5a2814") +
        rimmedLimbs(
          [
            [
              [40, 330, 40],
              [40, 366, 46],
            ],
            [
              [40, 296, 34],
              [41, 298, 34],
            ],
          ],
          "#e8a860",
          COAL,
          7,
        ),
    ) +
    fineLines(
      woman.lines +
        man.lines +
        stroke("M100 262H186M102 278H182", 5, "#5a2814") +
        dots(
          [
            [33, 297],
            [48, 297],
          ],
          3.4,
          COAL,
        ) +
        stroke("M22 340H58M20 356H62M20 372H62", 5, "#a4281a") +
        stroke("M300 0V60M300 330V408", 7, CREAM),
    )
  );
};

export const TECHS = {
  "Collective Raising": { seed: 259, draw: toddlersPassed },
  "Different Skills": { seed: 260, draw: fourCrafts },
  "Gender Division": { seed: 261, draw: joinedAtShoulder },
};
