import { bison, ground, stagAt } from "../background.mjs";
import { person, turned } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
  shaded,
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
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bandsOn, bulk, farHerd, patch } from "../patches.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const healerAndSick = () => {
  const sick = turned(
    person({
      size: 1.1,
      skin: "#b8602e",
      light: "#e8a060",
      pelt: COAL,
      hip: [0, 0],
      chest: [0, -90],
      head: [4, -146],
      eye: "#b8602e",
      arms: [
        [
          [-26, -40],
          [-22, 12],
        ],
        [
          [30, -44],
          [26, 10],
        ],
      ],
      legs: [
        [
          [2, 74],
          [-4, 148],
          [26, 152],
        ],
        [
          [-6, 76],
          [-12, 150],
          [18, 156],
        ],
      ],
      skirt: 0.7,
    }),
    376,
    320,
    1,
    90,
    -1,
  );
  const healer = person({
    size: 1.3,
    skin: "#3a1a10",
    light: "#a4562c",
    pelt: "#8c2a17",
    hair: "bun",
    hip: [234, 298],
    chest: [252, 196],
    head: [290, 136],
    turn: 14,
    arms: [
      [
        [322, 218],
        [384, 258],
      ],
      [
        [300, 254],
        [364, 270],
      ],
    ],
    legs: [
      [
        [310, 336],
        [216, 380],
        [182, 382],
      ],
      [
        [302, 352],
        [198, 388],
        [162, 390],
      ],
    ],
    skirt: 0.75,
  });
  const leaf = (x, y, size, turn, colour) =>
    placed(
      x,
      y,
      size,
      turn,
      fill("M-40 0C-20-26 18-26 42 0 18 26-20 26-40 0Z", colour) +
        stroke("M-50 0H34M-14 0-6-13M-14 0-6 13M6 0 14-11M6 0 14 11", 4, CREAM),
    );
  const bundle = (x, colour) =>
    limbs(
      [
        [
          [x, 44, 6],
          [x, 66, 9],
          [x - 16, 118, 14],
        ],
        [
          [x, 44, 6],
          [x, 66, 9],
          [x, 126, 14],
        ],
        [
          [x, 44, 6],
          [x, 66, 9],
          [x + 16, 118, 14],
        ],
      ],
      colour,
    ) + stroke(`M${x - 9} 68H${x + 9}`, 7, CREAM);
  return (
    spray(300, 240, 310, 180, "#f0d8a0", 0.8) +
    hand(48, 90, 0.58, -10, "#93301b") +
    pigment(
      stroke("M346 42C400 36 500 46 592 38", 9, "#4a2414") +
        bundle(384, SOOT) +
        bundle(442, "#8c3a1a") +
        bundle(500, SOOT) +
        bundle(558, "#8c3a1a") +
        ground(396, "#5a2a18") +
        fill("M176 352C290 340 480 344 584 352L588 384C460 392 280 392 172 384Z", "#5a2414") +
        sick.paint +
        leaf(394, 296, 1, -14, SOOT) +
        leaf(436, 292, 0.95, 12, "#5a2f1a") +
        leaf(416, 274, 0.9, 0, SOOT) +
        healer.paint +
        placed(
          -394,
          128,
          1,
          0,
          fill("M430 214 516 214C514 246 498 260 473 260 448 260 432 246 430 214Z", COAL) +
            oval(473, 214, 43, 9, OCHRE),
        ),
    ) +
    fineLines(
      sick.lines +
        healer.lines +
        placed(
          -394,
          128,
          1,
          0,
          stroke("M446 236 456 246 466 236 476 246 486 236 496 246", 4, CREAM) +
            stroke(
              "M456 200C448 184 464 176 456 158M476 200C468 184 484 176 476 154M496 200C488 184 504 176 496 158",
              4.5,
              CREAM,
            ),
        ) +
        stroke("M190 364H570", 4, "#d8a04c"),
    )
  );
};

const rootsShown = () => {
  const root = (x, spread, deep) =>
    limbs(
      [
        [
          [x, 246, 18],
          [x + 3, 246 + deep * 0.5, 12],
          [x - 4, 246 + deep, 4],
        ],
        [
          [x, 256, 13],
          [x - spread * 0.6, 292, 9],
          [x - spread, 344, 4],
        ],
        [
          [x, 256, 13],
          [x + spread * 0.6, 296, 9],
          [x + spread, 350, 4],
        ],
        [
          [x, 252, 11],
          [x - spread * 0.9, 270, 7],
          [x - spread * 1.4, 288, 4],
        ],
        [
          [x, 252, 11],
          [x + spread * 0.9, 268, 7],
          [x + spread * 1.4, 292, 4],
        ],
      ],
      CREAM,
    );
  const petals = around(5, 88, 88, 34, 29, -1.57)
    .map(([x, y]) => oval(x, y, 36, 32, RED_OCHRE))
    .join("");
  const frond = (side) =>
    Array.from({ length: 8 }, (unused, k) => {
      const y = 220 - k * 24;
      const x = 372 + Math.sin(k * 0.22) * 14;
      const long = 62 - k * 5;
      return [
        [x, y, 13],
        [x + side * long * 0.6, y - 17, 15],
        [x + side * long, y - 15, 6],
      ];
    });
  const crown = Array.from({ length: 11 }, (unused, k) => {
    const angle = -Math.PI * (0.14 + (0.72 * k) / 10);
    return [
      [238, 122, 9],
      [238 + Math.cos(angle) * 60, 122 + Math.sin(angle) * 92, 9],
    ];
  });
  const palm = [
    [
      [640, 214, 74],
      [584, 178, 56],
      [546, 156, 58],
    ],
    [
      [540, 140, 25],
      [494, 134, 22],
      [446, 146, 14],
    ],
  ];
  const curled = [
    [
      [548, 162, 26],
      [506, 172, 23],
      [514, 190, 18],
    ],
    [
      [560, 182, 24],
      [526, 196, 21],
      [536, 212, 16],
    ],
    [
      [548, 136, 24],
      [530, 104, 20],
      [506, 88, 14],
    ],
  ];
  return (
    spray(280, 130, 330, 160, "#b8864e", 0.6) +
    farHerd([["stag", 566, 50, 0.22, -1]], CLAY, 0.5) +
    hand(556, 336, 0.54, 8, RUST) +
    pigment(
      patch(
        "M0 240C120 232 240 248 360 238S540 246 600 240V408H0Z",
        "#4a1f12",
        spray(300, 240, 340, 40, HIDE, 0.9) + spray(300, 408, 340, 90, COAL, 0.9),
      ) +
        root(90, 44, 134) +
        root(238, 48, 146) +
        root(372, 44, 132) +
        limbs(
          [
            [
              [90, 250, 14],
              [82, 170, 12],
              [88, 108, 12],
            ],
            [
              [88, 218, 14],
              [54, 200, 24],
              [22, 168, 6],
            ],
            [
              [86, 200, 14],
              [122, 182, 24],
              [156, 152, 6],
            ],
          ],
          CLAY,
        ) +
        petals +
        oval(88, 90, 20, 18, COAL) +
        limbs(crown, CHALK) +
        limb(
          [
            [238, 250, 17],
            [238, 180, 15],
            [238, 130, 15],
          ],
          BONE,
        ) +
        patch(
          "M200 134C204 106 272 106 276 134 278 160 262 176 238 176 214 176 198 160 200 134Z",
          BRIGHT,
          spray(250, 164, 34, 24, SOOT, 0.7),
        ) +
        fill(
          "M234 230C206 224 190 230 164 202 176 204 178 196 176 184 196 194 202 188 206 176 216 198 232 204 236 216ZM242 214C270 210 286 214 312 186 300 188 298 180 300 168 280 178 274 172 270 160 260 182 244 188 240 200Z",
          BONE,
        ) +
        limb(
          [
            [372, 250, 14],
            [376, 140, 12],
            [388, 34, 7],
          ],
          OCHRE,
        ) +
        limbs([...frond(-1), ...frond(1)], OCHRE) +
        limbs(curled, "#6a2412") +
        bulk(palm, RED_OCHRE, { light: RUST, shade: HIDE }),
    ) +
    fineLines(
      dots(around(9, 88, 90, 12, 11), 3, OCHRE) +
        stroke(
          "M212 130 264 162M212 154 250 172M226 116 272 146M264 130 212 162M250 116 204 146",
          3.6,
          SOOT,
        ) +
        bandsOn(
          [
            [592, 184, 2.1, 26],
            [606, 193, 2.1, 28],
            [578, 175, 2.1, 25],
          ],
          6,
        ) +
        dots(
          [
            [30, 310],
            [160, 280],
            [164, 356],
            [306, 336],
            [304, 280],
            [440, 356],
            [36, 366],
            [200, 384],
            [470, 296],
            [506, 372],
          ],
          5.5,
          CLAY,
        ) +
        strokes(tufts(9, 50, 10, 240, 580, 6, 1, -13), 3.2, STRAW),
    )
  );
};

const greatMushroom = () => {
  const small = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [0, 0, 18],
          [0, -34, 14],
        ],
        CREAM,
      ) +
        fill("M-34-32C-30-66 30-66 34-32 14-24-14-24-34-32Z", RED_OCHRE) +
        dots(
          [
            [-14, -44],
            [2, -52],
            [16, -42],
          ],
          4.4,
          CREAM,
        ),
    );
  const gills = Array.from({ length: 25 }, (unused, k) => {
    const part = (k - 12) / 12;
    return `M${300 + part * 38} ${230 - Math.abs(part) * 4}L${300 + part * 200} ${164 + Math.abs(part) * 14}`;
  }).join("");
  const mouse =
    oval(486, 366, 34, 20, "#4a2414") +
    oval(520, 352, 19, 15, "#4a2414") +
    oval(512, 334, 11, 12, "#4a2414") +
    limb(
      [
        [454, 370, 7],
        [424, 378, 6],
        [404, 362, 3],
      ],
      "#4a2414",
    ) +
    stroke("M476 380 472 392M504 380 506 392", 6, "#4a2414");
  return (
    spray(300, 190, 300, 210, "#e8c27a", 0.6) +
    `<g opacity=".7">${fineLines(stagAt(60, 200, 0.24, "#6a2c18") + bison(546, 210, 0.5, "#6a2c18", "#2a140c", -1))}</g>` +
    hand(52, 62, 0.58, -10, RED_OCHRE) +
    hand(552, 66, 0.56, 10, RED_OCHRE) +
    pigment(
      ground(394, "#4a1e12") +
        shaded(
          limb(
            [
              [300, 196, 74],
              [298, 280, 80],
              [304, 350, 104],
              [304, 384, 118],
            ],
            CREAM,
          ),
          spray(350, 300, 40, 110, "#a8784a", 0.8),
        ) +
        fill("M92 172C150 224 240 236 300 236S450 224 508 172C440 150 160 150 92 172Z", "#e8c890") +
        shaded(
          fill(
            "M78 178C84 78 190 22 300 22S516 78 522 178C470 158 390 150 300 150S130 158 78 178Z",
            BLOOD,
          ),
          spray(230, 60, 160, 60, "#b8502c", 0.6) + spray(300, 170, 240, 40, "#4a0f08", 0.7),
        ) +
        stroke(gills, 7, "#6a3018") +
        fill(
          "M250 236C268 250 334 250 352 236L360 268C340 258 330 274 314 262 300 276 286 260 270 272 262 262 252 266 242 270Z",
          "#e8c890",
        ) +
        [
          [176, 104, 21, 15],
          [250, 62, 25, 15],
          [342, 78, 22, 16],
          [418, 112, 21, 16],
          [294, 124, 23, 11],
          [128, 146, 13, 8],
          [474, 150, 12, 8],
          [366, 44, 12, 7],
        ]
          .map(([x, y, rx, ry]) => oval(x, y, rx, ry, CREAM))
          .join("") +
        small(66, 392, 1) +
        small(130, 398, 1.25) +
        small(200, 396, 0.8) +
        small(398, 398, 0.9) +
        small(560, 394, 1.15) +
        mouse,
    ) +
    fineLines(
      stroke(
        "M282 290C278 320 280 346 270 376M302 284V380M322 296C326 326 326 350 336 374",
        3.4,
        "#a8784a",
      ) +
        dots([[525, 349]], 3, CREAM) +
        stroke("M536 356 552 352M536 360 552 362", 2.6, CREAM) +
        strokes(tufts(9, 50, 10, 392, 580, 12, 1, -13), 2.8, "#3a1a10"),
    )
  );
};

export const TECHS = {
  "Herbal Remedy": { seed: 70, draw: healerAndSick },
  "Learning Plants": { seed: 71, draw: rootsShown },
  "Mushroom Eating": { seed: 72, draw: greatMushroom },
};
