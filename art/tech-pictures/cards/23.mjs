import { ground, stagAt } from "../background.mjs";
import { grip } from "../figures.mjs";
import { H, dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
import { BLOOD, COAL, CREAM, OCHRE } from "../palette.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const longTube = () => {
  const SKIN = "#e0a848";
  const head = fill(
    "M-20 420C10 350 10 300 8 240-6 140 40 74 120 64 186 60 216 96 220 140L224 156 246 178 232 192C236 200 244 206 244 212 240 218 236 222 234 230 214 262 176 284 128 282 110 300 112 340 130 372L190 420Z",
    SKIN,
  );
  const cheek = shaded(
    oval(168, 220, 56, 50, SKIN),
    spray(182, 206, 50, 46, "#fbe6ac", 1) + spray(140, 262, 50, 30, "#8a4a1c", 0.8),
  );
  const hair = fill(
    "M222 128C200 44 110 20 50 60-10 110-14 220-20 330L-20 420 30 420C62 360 70 300 62 240 82 226 84 200 76 180 94 146 140 128 222 128Z",
    COAL,
  );
  const fist = grip({
    at: [350, 214],
    size: 0.82,
    turn: -90,
    skin: SKIN,
    light: "#fbe6ac",
    rim: "#4a1a0c",
    mark: "#8c2a17",
    elbow: [-250, -130],
  });
  const monkey =
    limbs(
      [
        [
          [500, 96, 30],
          [512, 124, 34],
          [520, 146, 30],
        ],
        [
          [496, 104, 14],
          [476, 130, 11],
          [484, 156, 9],
        ],
        [
          [508, 104, 14],
          [536, 122, 11],
          [548, 100, 9],
        ],
        [
          [514, 146, 17],
          [494, 160, 12],
          [498, 174, 9],
        ],
        [
          [526, 146, 17],
          [540, 162, 12],
          [536, 176, 9],
        ],
        [
          [532, 142, 9],
          [566, 144, 8],
          [580, 110, 7],
          [566, 88, 6],
          [554, 100, 5],
        ],
      ],
      COAL,
    ) +
    oval(492, 78, 21, 20, COAL) +
    oval(472, 74, 8, 9, COAL) +
    oval(512, 74, 8, 9, COAL) +
    oval(490, 82, 13, 12, "#d8a04c");
  return (
    spray(200, 210, 300, 230, "#c9642e", 0.55) +
    `<g opacity=".7">${fineLines(stagAt(300, 60, 0.24, "#c8844a") + stagAt(356, 70, 0.18, "#c8844a"))}</g>` +
    hand(530, 320, 0.6, 10, "#e0a848") +
    pigment(
      limb(
        [
          [604, 192, 26],
          [520, 178, 20],
          [440, 184, 13],
          [396, 176, 5],
        ],
        "#2a100a",
      ) +
        [
          [420, 164],
          [456, 160],
          [560, 150],
        ]
          .map(([x, y]) =>
            fill(
              `M${x} ${y + 22}C${x - 26} ${y + 4} ${x - 22} ${y - 14} ${x - 14} ${y - 26} ${x + 8} ${y - 14} ${x + 12} ${y + 4} ${x} ${y + 22}Z`,
              "#c8862e",
            ),
          )
          .join("") +
        monkey +
        head +
        hair +
        cheek +
        limb(
          [
            [238, 212, 26],
            [420, 214, 24],
            [588, 216, 24],
          ],
          COAL,
        ) +
        fist.paint +
        limbs(
          [
            [
              [250, 206, 12],
              [240, 202, 14],
              [228, 196, 10],
            ],
            [
              [250, 220, 12],
              [240, 224, 14],
              [226, 226, 10],
            ],
          ],
          "#8c2a17",
        ),
    ) +
    fineLines(
      stroke(
        "M290 202V226M306 202V226M420 203V226M436 203V226M452 203V226M540 204V227M556 204V227",
        6,
        CREAM,
      ) +
        oval(180, 142, 13, 9, CREAM) +
        dots([[184, 142]], 6, COAL) +
        stroke("M160 122Q182 112 206 126", 6, COAL) +
        stroke("M100 196 124 204M96 216 120 222M98 236 122 240", 7, "#8c2a17") +
        stroke("M150 190Q176 176 202 190", 4, "#8a4a1c") +
        dots(
          [
            [484, 78],
            [497, 78],
          ],
          2.8,
          COAL,
        ) +
        dots(
          [
            [40, 330],
            [62, 344],
            [86, 354],
            [110, 358],
          ],
          8,
          CREAM,
        ) +
        fist.lines,
    )
  );
};

const frogOverPoints = () => {
  const GOLD = OCHRE;
  const count = 9;
  const fan = Array.from({ length: count }, (unused, k) => {
    const angle = -62 + (124 * k) / (count - 1);
    return placed(
      300,
      408,
      1,
      angle,
      limb(
        [
          [0, 0, 9],
          [0, -170, 9],
        ],
        "#c98a5a",
      ) +
        fill("M0-152C-17-160-18-180 0-232 18-180 17-160 0-152Z", CREAM) +
        fill("M-11-190C-8-206-4-218 0-234 4-218 8-206 11-190 4-182-4-198-11-190Z", "#17100c") +
        stroke("M-7-150H7M-7-142H7", 4, BLOOD),
    );
  });
  const leg = (side) =>
    limbs(
      [
        [
          [300 + side * 52, 142, 40],
          [300 + side * 128, 104, 32],
          [300 + side * 142, 60, 22],
        ],
        [
          [300 + side * 142, 58, 20],
          [300 + side * 108, 128, 18],
          [300 + side * 128, 168, 14],
        ],
        [
          [300 + side * 38, 92, 24],
          [300 + side * 84, 62, 17],
          [300 + side * 82, 28, 14],
        ],
      ],
      GOLD,
    ) +
    [
      [128, 168, 158, 184],
      [128, 168, 128, 190],
      [128, 168, 104, 182],
      [82, 28, 104, 12],
      [82, 28, 76, 4],
      [82, 28, 58, 16],
    ]
      .map(
        ([x, y, toX, toY]) =>
          limb(
            [
              [300 + side * x, y, 10],
              [300 + side * toX, toY, 7],
            ],
            GOLD,
          ) + oval(300 + side * toX, toY, 7, 7, GOLD),
      )
      .join("");
  const skull = (x, y) =>
    oval(x, y, 27, 25, CREAM) +
    fill(`M${x - 15} ${y + 14}H${x + 15}L${x + 12} ${y + 38}H${x - 12}Z`, CREAM);
  const skullLines = (x, y) =>
    dots(
      [
        [x - 10, y + 2],
        [x + 10, y + 2],
      ],
      7,
      "#1a100c",
    ) +
    stroke(
      `M${x - 6} ${y + 26}V${y + 38}M${x} ${y + 26}V${y + 38}M${x + 6} ${y + 26}V${y + 38}M${x} ${y + 12}V${y + 16}`,
      3.4,
      "#1a100c",
    );
  return (
    spray(300, 130, 300, 190, "#a4622c", 0.75) +
    hand(48, 60, 0.54, -10, "#c2562f") +
    hand(552, 60, 0.54, 10, "#c2562f") +
    pigment(
      fan.join("") +
        leg(-1) +
        leg(1) +
        shaded(
          fill(
            "M300 26C332 26 350 44 350 66 366 100 368 150 344 178 322 196 278 196 256 178 232 150 234 100 250 66 250 44 268 26 300 26Z",
            GOLD,
          ),
          spray(270, 80, 60, 60, "#efe3c8", 0.5) + spray(330, 170, 70, 40, "#7c3a1c", 0.8),
        ) +
        oval(264, 46, 15, 15, GOLD) +
        oval(336, 46, 15, 15, GOLD) +
        oval(300, 96, 19, 15, COAL) +
        oval(268, 126, 14, 17, COAL) +
        oval(334, 122, 15, 18, COAL) +
        oval(300, 156, 18, 14, COAL) +
        oval(280, 68, 10, 8, COAL) +
        oval(322, 66, 9, 8, COAL) +
        [
          [-1, 112, 108],
          [1, 112, 108],
          [-1, 136, 78],
          [1, 136, 78],
        ]
          .map(([side, x, y]) => oval(300 + side * x, y, 9, 9, COAL))
          .join("") +
        skull(66, 322) +
        skull(534, 322),
    ) +
    fineLines(
      dots(
        [
          [262, 44],
          [338, 44],
        ],
        8,
        COAL,
      ) +
        dots(
          [
            [259, 41],
            [335, 41],
          ],
          3,
          CREAM,
        ) +
        skullLines(66, 322) +
        skullLines(534, 322) +
        fan
          .map((unused, k) => {
            const angle = ((-62 + (124 * k) / (count - 1)) * Math.PI) / 180;
            return k % 2 === 1
              ? fill(
                  `M${300 + Math.sin(angle) * 252} ${408 - Math.cos(angle) * 252}l-5 -12 5 -12 5 12Z`,
                  CREAM,
                )
              : "";
          })
          .join(""),
    )
  );
};

const mortarAndPetals = () => {
  const petal = (x, y, turn, colour, size = 1) =>
    placed(
      x,
      y,
      size,
      turn,
      fill("M0-20C16-14 16 12 0 20-14 12-16-12 0-20Z", colour) + stroke("M0-10V12", 3, "#f0c890"),
    );
  const petals = [
    [90, 70, 30, "#a4281a"],
    [160, 130, -40, "#c8782a"],
    [210, 56, 70, "#a4281a"],
    [276, 120, 10, "#a4281a"],
    [336, 60, -30, "#c8782a"],
    [226, 176, 40, "#c8782a"],
    [150, 206, -10, "#a4281a"],
    [318, 168, 60, "#a4281a"],
    [66, 164, 20, "#c8782a"],
    [256, 24, 0, "#c8782a"],
  ];
  const fist = grip({
    at: [424, 118],
    size: 0.96,
    turn: 34,
    flip: -1,
    skin: "#8c3a1e",
    light: "#d8784a",
    elbow: [-230, 10],
  });
  const pot = (x, y, size, colour, inside) =>
    placed(
      x,
      y,
      size,
      0,
      fill("M-34-30H34C46 0 34 32 0 34-34 32-46 0-34-30Z", colour) + oval(0, -30, 35, 9, inside),
    );
  return (
    spray(280, 250, 320, 190, "#d8a878", 0.75) +
    `<g opacity=".7">${fineLines(stagAt(544, 250, 0.22, "#8a5a40", -1))}</g>` +
    hand(40, 250, 0.56, -10, "#a4391e") +
    pigment(
      ground(394, "#4a2a1c") +
        oval(270, 222, 142, 27, "#8a7a6c") +
        limb(
          [
            [500, 6, 34],
            [424, 118, 36],
            [350, 226, 52],
          ],
          "#c8965a",
        ) +
        shaded(
          fill(
            "M128 220C150 236 210 246 270 246S390 236 412 220C414 290 384 334 326 350L340 392H200L214 350C156 334 126 290 128 220Z",
            "#3a2e28",
          ),
          spray(190, 270, 70, 80, "#a89684", 0.8),
        ) +
        fist.paint +
        petals.map((given) => petal(...given)).join("") +
        petal(210, 226, 80, "#a4281a", 0.9) +
        petal(262, 230, 95, "#c8782a", 0.9) +
        petal(300, 222, 60, "#a4281a", 0.8) +
        pot(70, 362, 0.9, "#8c2a17", "#e8c05a") +
        pot(470, 360, 1, "#8c2a17", "#17100c") +
        pot(556, 366, 0.8, "#4a2414", "#c8782a"),
    ) +
    fineLines(
      fist.lines +
        stroke(
          "M150 274 166 290 182 274 198 290 214 274 230 290 246 274 262 290 278 274 294 290 310 274 326 290 342 274 358 290 374 274 388 288",
          5,
          "#d8c0a0",
        ) +
        dots(
          [
            [190, 318],
            [230, 324],
            [270, 326],
            [310, 324],
            [350, 318],
          ],
          5,
          "#d8c0a0",
        ) +
        stroke("M42 362H98M440 362 456 372 470 362 484 372 500 362", 5, CREAM) +
        dots(
          [
            [120, 386],
            [136, 378],
            [148, 390],
            [164, 382],
            [392, 384],
            [408, 390],
            [418, 378],
          ],
          5,
          "#5a2414",
        ),
    )
  );
};

export const TECHS = {
  Blowpipe: { seed: 73, draw: longTube },
  "Poison Tips": { seed: 74, draw: frogOverPoints },
  "Herbal Mixture": { seed: 75, draw: mortarAndPetals },
};
