import { painted, lined } from "../figures.mjs";
import { stone, blaze } from "../fire_and_stones.mjs";
import { fur } from "../fur.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, limbs, within, placed } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const familyInCave = () => {
  const people = [
    inPose("sitting", {
      at: [96, 316],
      size: 0.72,
      skin: "#7a2414",
      light: "#e08a50",
      pelt: "#17100c",
      hair: "long",
      arms: [
        [
          [44, -44],
          [84, -52],
        ],
        [
          [48, -28],
          [90, -30],
        ],
      ],
    }),
    inPose("sitting", {
      at: [388, 316],
      size: 0.72,
      look: -1,
      skin: "#17100c",
      light: "#8a4a2a",
      pelt: "#c2401c",
      hair: "bun",
      arms: [
        [
          [44, -44],
          [84, -52],
        ],
        [
          [48, -28],
          [90, -30],
        ],
      ],
    }),
    inPose("sitting", {
      at: [184, 336],
      size: 0.46,
      skin: "#a4461e",
      light: "#e08a50",
      pelt: "#f4e8cc",
      hair: "short",
      arms: [
        [
          [44, -44],
          [84, -62],
        ],
      ],
    }),
  ];
  const cave =
    "M20 396C4 300 24 190 78 126L98 188 122 92C146 72 170 58 194 52L216 134 242 42C276 32 312 32 340 38L362 116 390 50C424 62 446 78 464 98L482 160 502 130C550 170 590 200 620 210V396Z";
  return (
    pigment(
      inked(
        cave,
        "#c98a3c",
        spray(270, 330, 260, 200, "#ffd27a", 0.95) + spray(600, 300, 110, 130, "#f8ecd0", 0.95),
        9,
        "#17100c",
      ) +
        within(fill(cave, "#000"), fill("M-10 366C120 352 300 372 620 356V420H-10Z", "#5a2814")) +
        painted(people) +
        [
          [232, 380, 13],
          [258, 386, 14],
          [288, 384, 14],
          [312, 378, 12],
        ]
          .map(([x, y, r]) => stone(x, y, r + 3, r, "#3a302a", "#a8a098"))
          .join("") +
        blaze(272, 372, 0.92) +
        limbs(
          [
            [
              [468, 304, 44],
              [506, 294, 52],
              [540, 302, 40],
            ],
            [
              [540, 298, 34],
              [562, 296, 30],
              [586, 308, 15],
            ],
            [
              [556, 280, 12],
              [558, 276, 11],
            ],
            [
              [462, 312, 27],
              [458, 356, 18],
            ],
            [
              [482, 316, 24],
              [488, 360, 17],
            ],
            [
              [528, 314, 25],
              [522, 358, 17],
            ],
            [
              [544, 312, 24],
              [554, 356, 17],
            ],
          ],
          "#2a140c",
        ),
    ) + fineLines(lined(people) + dots([[572, 292]], 3, "#f0dcb0"))
  );
};

const overhangCamp = () => {
  const cliff =
    "M-12-12H612V84C560 112 500 92 440 108 360 128 270 116 222 158 178 200 190 268 168 326 160 360 150 390 146 420H-12Z";
  const screen =
    inked(
      "M236 388 330 176C400 164 470 158 536 152L488 388Z",
      "#d8923c",
      spray(400, 220, 110, 70, "#fbe0a8", 0.8) + spray(300, 360, 90, 60, "#7a3a18", 0.8),
      8,
    ) +
    fill("M330 388C336 330 350 290 384 280 412 292 414 340 408 388Z", "#17100c") +
    limbs(
      [
        [
          [226, 394, 12],
          [344, 132, 10],
        ],
        [
          [300, 392, 9],
          [398, 126, 8],
        ],
        [
          [430, 392, 9],
          [474, 116, 8],
        ],
        [
          [492, 394, 12],
          [552, 112, 10],
        ],
      ],
      "#3a180e",
    );
  const people = [
    inPose("standing", {
      at: [558, 306],
      size: 0.52,
      look: -1,
      skin: "#17100c",
      light: "#8a4a2a",
      pelt: "#c2401c",
      hair: "long",
      arms: [
        [
          [36, -50],
          [76, -58],
        ],
        [
          [34, -34],
          [72, -30],
        ],
      ],
    }),
    inPose("sitting", {
      at: [206, 352],
      size: 0.46,
      skin: "#17100c",
      light: "#8a4a2a",
      pelt: "#e8a030",
      hair: "bun",
      arms: [
        [
          [44, -44],
          [84, -52],
        ],
      ],
    }),
  ];
  return (
    pigment(
      spray(400, 270, 260, 170, "#8a5a34", 0.55) +
        inked(
          cliff,
          "#8c3a1c",
          spray(90, 60, 200, 140, "#d8783c", 0.75) + spray(420, 100, 200, 30, "#2a120a", 0.8),
          8,
        ) +
        fill("M150 392C300 376 460 392 612 380V420H150Z", "#5a2814") +
        screen +
        painted(people),
    ) +
    fineLines(
      lined(people) +
        stroke("M300 250 520 236M272 316 334 312M412 308 508 300", 5, "#8c2a17") +
        stroke(
          "M-10 60C80 40 160 70 240 44S420 60 610 30M-10 130C60 110 120 140 190 120M-10 210C50 196 100 220 168 204M-10 300C40 286 100 310 160 292",
          6,
          "#4a1c0e",
        ),
    )
  );
};

const sleepersUnderSky = () => {
  const sleeper = (x, y, size, look, skin, cover, dark) => {
    const body = limb(
      [
        [34, 2, 46],
        [90, -8, 66],
        [150, 0, 50],
        [200, 12, 30],
      ],
      cover,
    );
    return placed(
      x,
      y,
      size,
      0,
      limbs(
        [
          [
            [196, 14, 17],
            [226, 16, 14],
            [230, 2, 10],
          ],
        ],
        skin,
      ) +
        limb(
          [
            [34, 2, 54],
            [90, -8, 74],
            [150, 0, 58],
            [200, 12, 38],
          ],
          COAL,
        ) +
        within(body, body + fur(7 + x, 60, 10, -40, 200, 70, 10, 9, 3.6, [dark])) +
        placed(
          0,
          2,
          0.95,
          -78,
          fill(
            "M-26-10C-14-32 22-28 26-4L38 10 29 15 28 26C14 36-10 34-20 24-30 12-32 0-26-10Z",
            skin,
          ) +
            fill(
              "M24-12C14-42-28-42-42-12-50 8-52 36-56 56-40 60-36 50-30 44-26 28-24 8-12-2 2-10 16-6 24-12Z",
              COAL,
            ) +
            stroke("M6 2 18 4", 4, COAL),
        ),
      look,
    );
  };
  const guard = inPose("standing", {
    at: [74, 170],
    size: 0.6,
    look: -1,
    skin: "#17100c",
    light: "#8a4a2a",
    pelt: "#c2401c",
    hair: "short",
    arms: [
      [
        [30, -36],
        [46, -76],
      ],
    ],
  });
  return (
    pigment(
      fill("M-10-10H612V214C500 200 420 226 300 212S90 226-10 212Z", "#1c2c44") +
        spray(300, 210, 330, 50, "#5a7a94", 0.7) +
        oval(320, 62, 34, 34, "#f8ecc8") +
        oval(334, 54, 30, 30, "#1c2c44") +
        limbs(
          [
            [
              [500, 262, 30],
              [496, 170, 22],
              [510, 96, 14],
              [540, 30, 6],
            ],
            [
              [498, 160, 13],
              [450, 112, 9],
              [436, 60, 5],
            ],
            [
              [506, 120, 11],
              [560, 92, 8],
              [586, 60, 4],
            ],
            [
              [452, 114, 7],
              [414, 104, 4],
            ],
            [
              [504, 176, 10],
              [556, 160, 6],
              [580, 134, 4],
            ],
          ],
          "#0c0806",
        ) +
        limb(
          [
            [44, 40, 7],
            [48, 256, 8],
          ],
          "#e8b050",
        ) +
        guard.paint +
        sleeper(208, 274, 0.8, 1, "#a4461e", "#8c2a17", "#3a0e08") +
        sleeper(56, 354, 1, 1, "#7a2414", "#f4e8cc", "#a8784a") +
        sleeper(346, 352, 1, 1, "#a4461e", "#5a3420", "#17100c"),
    ) +
    fineLines(
      guard.lines +
        dots(
          [
            [60, 24],
            [130, 60],
            [180, 30],
            [230, 90],
            [392, 40],
            [420, 150],
            [160, 130],
            [260, 150],
            [380, 100],
            [570, 24],
            [120, 176],
          ],
          4.5,
          "#f8ecc8",
        ),
    )
  );
};

export const TECHS = {
  "Cave Settling": { seed: 202, draw: familyInCave },
  "Rock Shelters": { seed: 203, draw: overhangCamp },
  "Life on Ground": { seed: 204, draw: sleepersUnderSky },
};
