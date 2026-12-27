import { person } from "../figures.mjs";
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
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
} from "../palette.mjs";
import { farHerd, patch, ripples } from "../patches.mjs";
import { limb, limbs, line, placed } from "../shapes.mjs";
import { fish } from "../small_parts.mjs";

const barbedHeadAndLine = () => {
  const spine = [
    [566, 96, 5],
    [480, 114, 30],
    [360, 134, 42],
    [230, 152, 42],
    [120, 166, 34],
    [66, 174, 30],
  ];
  const barbs = [
    [470, 118],
    [390, 132],
    [306, 144],
    [222, 156],
  ];
  const barb = (x, y) =>
    fill(
      `M${x + 14} ${y - 8}C${x - 4} ${y + 40} ${x - 40} ${y + 78} ${x - 96} ${y + 92} ${x - 66} ${y + 60} ${x - 56} ${y + 30} ${x - 52} ${y}Z`,
      CREAM,
    );
  const coil = Array.from({ length: 74 }, (unused, k) => {
    const angle = 4.4 + k * 0.29;
    const reach = 98 - k * 1.12;
    return [136 + Math.cos(angle) * reach * 1.18, 308 + Math.sin(angle) * reach * 0.86];
  });
  const seal =
    fill(
      "M330 330C350 296 400 288 450 300 492 304 520 292 548 268 562 262 582 272 580 288 578 304 556 308 546 318 520 344 470 358 420 352 390 352 372 356 352 372 344 360 326 366 316 378 312 356 318 340 330 330Z",
      "#3a1a10",
    ) + fill("M440 344C446 366 432 384 410 390 412 370 414 356 418 346Z", "#3a1a10");
  return (
    spray(320, 130, 320, 130, "#f0c088", 0.75) +
    spray(420, 330, 230, 110, "#7a4a30", 0.5) +
    `<g opacity=".9">${pigment(seal)}</g>` +
    hand(46, 62, 0.58, -10, "#8c2a17") +
    pigment(
      stroke(line([[74, 176], [40, 190], [24, 216], [30, 250], ...coil]), 12, COAL) +
        shaded(
          limb(spine, CREAM) + barbs.map(([x, y]) => barb(x, y)).join(""),
          spray(300, 176, 280, 26, "#a87a4a", 0.7),
        ) +
        stroke("M74 156 78 194M90 152 94 192M106 150 110 190", 9, "#8c2a17"),
    ) +
    fineLines(
      dots(
        coil.slice(4).filter((unused, k) => k % 2 === 0),
        2.4,
        "#c98a4e",
      ) +
        stroke("M136 154Q300 134 520 96", 4.5, "#8c2a17") +
        strokes(
          [
            [160, 160, 5, 16],
            [178, 158, 5, 16],
            [196, 156, 5, 16],
            [260, 148, 5, 16],
            [278, 146, 5, 16],
            [296, 144, 5, 16],
            [360, 134, 5, 16],
            [378, 131, 5, 16],
          ],
          4.5,
          "#8c2a17",
        ) +
        dots([[558, 280]], 4, CREAM) +
        [
          [540, 230, 9],
          [560, 206, 6],
          [532, 190, 5],
          [500, 246, 6],
          [330, 240, 7],
          [348, 218, 5],
        ]
          .map(
            ([x, y, r]) =>
              `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${CREAM}" stroke-width="3.4"/>`,
          )
          .join("") +
        stroke(
          "M290 392Q310 382 330 392T370 392 410 392 450 392 490 392 530 392 570 392",
          5,
          CREAM,
        ),
    )
  );
};

const wadingSpearer = () => {
  const wader = person({
    size: 1.22,
    skin: "#2a140c",
    light: "#8a4a2c",
    pelt: OCHRE,
    hair: "bun",
    hip: [244, 214],
    chest: [266, 116],
    head: [304, 62],
    turn: 24,
    arms: [
      [
        [328, 94],
        [372, 50],
      ],
      [
        [316, 154],
        [372, 140],
      ],
    ],
    legs: [
      [
        [322, 220],
        [286, 288],
        [320, 302],
      ],
      [
        [240, 290],
        [234, 384],
        [262, 392],
      ],
    ],
    skirt: 0.5,
  });
  const reed = (x, top, lean) =>
    limb(
      [
        [x, 330, 10],
        [x + lean * 0.4, (330 + top) / 2, 8],
        [x + lean, top, 5],
      ],
      EARTH,
    ) +
    limb(
      [
        [x + lean, top + 8, 16],
        [x + lean * 1.1, top - 34, 15],
      ],
      SOOT,
    );
  return (
    spray(300, 160, 260, 200, "#e0b07a", 0.6) +
    farHerd([
      ["stag", 70, 62, 0.26],
      ["stag", 128, 72, 0.18],
      ["bison", 524, 58, 0.62, -1],
    ]) +
    hand(166, 120, 0.6, -10, RED_OCHRE) +
    pigment(
      [
        [30, 196, 14],
        [62, 236, -10],
        [92, 180, 10],
        [530, 214, 8],
        [562, 172, -12],
        [588, 220, -8],
      ]
        .map((given) => reed(...given))
        .join("") +
        patch(
          "M0 312C80 302 150 322 230 312S400 302 470 314 560 308 600 312V408H0Z",
          "#6a2c16",
          spray(300, 306, 340, 40, CLAY, 0.8) + spray(300, 412, 340, 70, COAL, 0.8),
        ) +
        wader.paint +
        ripples(
          [
            [-10, 328, 7, 11],
            [286, 328, 12, 11],
          ],
          7,
          CREAM,
        ) +
        fish(436, 366, 1.05, 186, CREAM, SOOT) +
        fish(116, 366, 0.95, 5, OCHRE, SOOT) +
        fish(546, 384, 0.6, 184, RUST, CREAM) +
        fish(24, 388, 0.55, 8, RUST, CREAM) +
        limb(
          [
            [372, 2, 12],
            [372, 180, 13],
            [372, 330, 12],
          ],
          BLOOD,
        ) +
        fill("M372 392 354 334 372 344 390 334Z", CHALK) +
        limbs(
          [
            [
              [350, 56, 16],
              [370, 46, 19],
              [388, 52, 14],
            ],
            [
              [352, 146, 17],
              [372, 137, 20],
              [390, 143, 14],
            ],
          ],
          "#2a140c",
        ),
    ) +
    fineLines(
      wader.lines +
        ripples([[180, 392, 5, 9]], 5, BONE) +
        stroke("M196 344Q236 362 284 344M334 344Q372 362 412 344", 5, CREAM) +
        stroke("M365 30H379M365 78H379M365 88H379M365 176H379M365 186H379M365 196H379", 5, CREAM) +
        dots(
          Array.from({ length: 11 }, (unused, k) => [420 + k * 15, 128 + (k % 2) * 10]),
          3.4,
          BLOOD,
        ),
    )
  );
};

const crabOnShells = () => {
  const SHELL = "#e8b04c";
  const legs = [-1, 1].flatMap((side) =>
    [
      [0, 96, 172, 226, 268],
      [1, 100, 190, 214, 300],
      [2, 96, 178, 246, 318],
    ].map(([, reach, kneeX, kneeDrop, footY], k) => [
      [300 + side * reach, 210 + k * 20, 26],
      [300 + side * kneeX, 188 + k * 34, 21],
      [300 + side * (kneeDrop - k * 14), footY, 8],
    ]),
  );
  const arms = [-1, 1].map((side) => [
    [300 + side * 90, 168, 34],
    [300 + side * 150, 140, 30],
    [300 + side * 166, 100, 32],
  ]);
  const claw = (side) =>
    placed(
      300 + side * 172,
      84,
      1.12,
      side * 8,
      fill(
        "M-24 16C-52-18-40-66-2-84-14-54-8-38 4-26 14-44 22-60 18-80 52-56 50-4 20 20 6 30-12 28-24 16Z",
        SHELL,
      ),
      side,
    );
  const cockle = (x, y, size, turn, colour) =>
    placed(
      x,
      y,
      size,
      turn,
      fill("M0 24C-40 18-46-24 0-34 46-24 40 18 0 24Z", colour) +
        stroke("M0 20V-28M-4 20-20-24M4 20 20-24M-8 18-34-8M8 18 34-8", 3.4, "#5a2414"),
    );
  const heap = [
    [60, 380, 1.1, -14, CREAM],
    [140, 366, 1.15, 8, "#d8a878"],
    [222, 352, 1.15, -8, CREAM],
    [304, 350, 1.2, 4, "#d8a878"],
    [386, 354, 1.15, 10, CREAM],
    [464, 366, 1.15, -8, "#d8a878"],
    [544, 382, 1.1, 12, CREAM],
    [100, 404, 1.1, 6, CREAM],
    [186, 398, 1.15, -10, "#d8a878"],
    [268, 396, 1.1, 8, CREAM],
    [350, 396, 1.15, -6, "#d8a878"],
    [430, 402, 1.1, 8, CREAM],
    [510, 408, 1.1, -5, "#d8a878"],
  ];
  return (
    spray(300, 210, 300, 190, "#d8844a", 0.6) +
    hand(50, 220, 0.56, -10, "#e0b04c") +
    hand(552, 220, 0.56, 10, "#e0b04c") +
    pigment(
      ovalGround() +
        limbs(legs, "#c98a2e") +
        heap.map((given) => cockle(...given)).join("") +
        limbs(arms, SHELL) +
        [-1, 1].map(claw).join("") +
        stroke("M268 144 262 112M332 144 338 112", 11, SHELL) +
        shaded(
          fill(
            "M300 134C370 132 428 160 424 206 416 254 362 286 300 288 238 286 184 254 176 206 172 160 230 132 300 134Z",
            SHELL,
          ),
          spray(300, 260, 130, 60, "#a4501e", 0.85) + spray(280, 160, 100, 36, "#f8e0a0", 0.8),
        ) +
        dots(
          [
            [262, 106],
            [338, 106],
          ],
          12,
          COAL,
        ),
    ) +
    fineLines(
      dots(
        [
          [266, 102],
          [342, 102],
        ],
        3.4,
        CREAM,
      ) +
        stroke(
          "M300 176V268M284 180C262 192 250 216 254 252M316 180C338 192 350 216 346 252",
          6,
          "#6a2412",
        ) +
        dots(
          [
            [212, 196],
            [226, 218],
            [244, 238],
            [388, 196],
            [374, 218],
            [356, 238],
            [230, 190],
            [370, 190],
            [280, 224],
            [320, 224],
          ],
          5,
          "#6a2412",
        ) +
        stroke("M196 172Q240 146 300 148T404 172", 4, "#8c3a1a") +
        stroke("M268 54Q286 34 300 52 316 34 334 54M44 60Q58 44 70 58 82 44 98 60", 6, CREAM),
    )
  );
};

const ovalGround = () => oval(300, 420, 330, 74, "#3a140c");

export const TECHS = {
  Harpoon: { seed: 67, draw: barbedHeadAndLine },
  Spearfishing: { seed: 68, draw: wadingSpearer },
  "Seafood Eating": { seed: 69, draw: crabOnShells },
};
