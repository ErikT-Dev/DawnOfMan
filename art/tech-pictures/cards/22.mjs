import { ground, stagAt, bison } from "../background.mjs";
import { person, turned } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, limbs, placed, around } from "../shapes.mjs";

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
        stroke("M-50 0H34M-14 0-6-13M-14 0-6 13M6 0 14-11M6 0 14 11", 4, "#e8d8a0"),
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
        bundle(384, "#5a4a1c") +
        bundle(442, "#8c3a1a") +
        bundle(500, "#5a4a1c") +
        bundle(558, "#8c3a1a") +
        ground(396, "#5a2a18") +
        fill("M176 352C290 340 480 344 584 352L588 384C460 392 280 392 172 384Z", "#5a2414") +
        sick.paint +
        leaf(394, 296, 1, -14, "#4a4a1c") +
        leaf(436, 292, 0.95, 12, "#6a5a20") +
        leaf(416, 274, 0.9, 0, "#4a4a1c") +
        healer.paint +
        placed(
          -394,
          128,
          1,
          0,
          fill("M430 214 516 214C514 246 498 260 473 260 448 260 432 246 430 214Z", COAL) +
            oval(473, 214, 43, 9, "#8c9a50"),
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
  const root = (x, spread, deep, colour) =>
    limbs(
      [
        [
          [x, 246, 15],
          [x + 3, 246 + deep * 0.5, 10],
          [x - 4, 246 + deep, 4],
        ],
        [
          [x, 256, 11],
          [x - spread * 0.6, 292, 8],
          [x - spread, 340, 3],
        ],
        [
          [x, 256, 11],
          [x + spread * 0.6, 296, 8],
          [x + spread, 346, 3],
        ],
        [
          [x, 252, 9],
          [x - spread * 0.9, 270, 6],
          [x - spread * 1.3, 284, 3],
        ],
        [
          [x, 252, 9],
          [x + spread * 0.9, 268, 6],
          [x + spread * 1.3, 288, 3],
        ],
      ],
      colour,
    );
  const petals = around(5, 116, 92, 32, 27, -1.57)
    .map(([x, y]) => oval(x, y, 34, 29, "#c8321c"))
    .join("");
  const frond = (side) =>
    Array.from({ length: 9 }, (unused, k) => {
      const y = 218 - k * 21;
      const x = 440 + Math.sin(k * 0.22) * 14;
      const long = 66 - k * 6;
      return [
        [x, y, 12],
        [x + side * long * 0.6, y - 16, 13],
        [x + side * long, y - 14, 5],
      ];
    });
  const crown = Array.from({ length: 13 }, (unused, k) => {
    const angle = -Math.PI * (0.12 + (0.76 * k) / 12);
    return [
      [300, 116, 8],
      [300 + Math.cos(angle) * 58, 116 + Math.sin(angle) * 74, 7],
    ];
  });
  const curled = [
    [
      [566, 196, 24],
      [534, 206, 22],
      [542, 222, 18],
    ],
    [
      [570, 218, 24],
      [540, 228, 22],
      [550, 242, 18],
    ],
  ];
  const finger =
    limbs(
      [
        [
          [660, 250, 92],
          [610, 220, 70],
          [580, 200, 62],
        ],
        [
          [570, 178, 27],
          [526, 172, 23],
          [474, 178, 15],
        ],
        [
          [580, 178, 26],
          [560, 148, 21],
          [534, 134, 15],
        ],
      ],
      "#c2562f",
    ) +
    curled
      .map(
        (bent) =>
          limb(
            bent.map(([x, y, width]) => [x, y, width + 6]),
            "#3a140a",
          ) + limb(bent, "#c2562f"),
      )
      .join("");
  return (
    spray(300, 130, 330, 160, "#c9a06a", 0.6) +
    hand(44, 206, 0.5, -8, "#c2562f") +
    pigment(
      fill("M0 240C120 232 240 248 360 238S540 246 600 240V408H0Z", "#2c1a12") +
        root(118, 44, 130, "#e8d0a0") +
        root(300, 48, 142, "#e8d0a0") +
        root(440, 46, 128, "#e8d0a0") +
        limb(
          [
            [118, 248, 12],
            [112, 170, 11],
            [116, 108, 11],
          ],
          "#a8a050",
        ) +
        limbs(
          [
            [
              [116, 212, 13],
              [82, 196, 20],
              [52, 168, 5],
            ],
            [
              [114, 196, 13],
              [146, 178, 20],
              [178, 150, 5],
            ],
          ],
          "#a8a050",
        ) +
        petals +
        oval(116, 92, 19, 17, COAL) +
        limb(
          [
            [300, 248, 15],
            [300, 180, 14],
            [300, 130, 14],
          ],
          "#c8b878",
        ) +
        limbs(crown, "#b85a9a") +
        shaded(oval(300, 134, 37, 33, "#8a9a5a"), spray(300, 150, 30, 24, "#3a4020", 0.8)) +
        fill(
          "M296 226C268 220 252 226 226 198 238 200 240 192 238 180 258 190 264 184 268 172 278 194 294 200 298 212ZM304 210C332 206 348 210 374 182 362 184 360 176 362 164 342 174 336 168 332 156 322 178 306 184 302 196Z",
          "#c8b878",
        ) +
        limb(
          [
            [440, 248, 12],
            [444, 140, 10],
            [456, 38, 6],
          ],
          "#d8a83c",
        ) +
        limbs([...frond(-1), ...frond(1)], "#d8a83c") +
        finger,
    ) +
    fineLines(
      dots(around(9, 116, 92, 11, 10), 2.6, "#e8b04c") +
        stroke(
          "M276 126 324 126M272 138 328 138M278 150 322 150M288 112 284 160M312 112 316 160",
          3,
          "#e8e0b0",
        ) +
        stroke("M596 180 588 244M612 186 604 250", 5.5, CREAM) +
        dots(
          [
            [60, 300],
            [196, 278],
            [206, 352],
            [392, 330],
            [400, 280],
            [560, 356],
            [36, 366],
            [250, 384],
          ],
          5,
          "#8a6a4c",
        ) +
        strokes(tufts(9, 40, 10, 240, 480, 6, 1, -12), 2.8, "#a8a050"),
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
        fill("M-34-32C-30-66 30-66 34-32 14-24-14-24-34-32Z", "#8c2a17") +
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
    spray(300, 190, 300, 210, "#f0c088", 0.75) +
    `<g opacity=".7">${fineLines(stagAt(60, 200, 0.24, "#6a2c18") + bison(546, 210, 0.5, "#6a2c18", "#2a140c", -1))}</g>` +
    hand(52, 62, 0.58, -10, "#8c2a17") +
    hand(552, 66, 0.56, 10, "#8c2a17") +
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
            "#a42a16",
          ),
          spray(230, 60, 160, 60, "#e8703a", 0.8) + spray(300, 170, 240, 40, "#4a0f08", 0.7),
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
