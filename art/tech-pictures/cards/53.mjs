import { ground } from "../background.mjs";
import { face, person, painted, lined } from "../figures.mjs";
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
import { limb, limbs } from "../shapes.mjs";
import { rimmed, posed, STANDING } from "../small_parts.mjs";

const grapplers = () => {
  const dark = person({
    size: 1.02,
    skin: "#17100c",
    light: "#7a4a30",
    pelt: "#e8b040",
    hair: "bun",
    look: 1,
    hip: [186, 246],
    chest: [236, 172],
    head: [262, 106],
    arms: [
      [
        [310, 160],
        [372, 146],
      ],
      [
        [288, 222],
        [352, 226],
      ],
    ],
    legs: [
      [
        [130, 306],
        [70, 362],
        [94, 382],
      ],
      [
        [246, 296],
        [214, 374],
        [250, 386],
      ],
    ],
  });
  const pale = person({
    size: 1.02,
    skin: "#f0dcb0",
    light: "#fffaf0",
    shade: "#a8703c",
    pelt: "#1f5a60",
    mark: "#a4281a",
    hair: "long",
    look: -1,
    hip: [420, 246],
    chest: [370, 172],
    head: [344, 106],
    arms: [
      [
        [300, 196],
        [240, 214],
      ],
      [
        [316, 140],
        [252, 160],
      ],
    ],
    legs: [
      [
        [476, 306],
        [534, 362],
        [510, 382],
      ],
      [
        [360, 296],
        [392, 374],
        [356, 386],
      ],
    ],
  });
  const puff = (x, y, rx, ry) => oval(x, y, rx, ry, "#d8a878");
  return (
    spray(300, 190, 310, 200, "#e8a050", 0.75) +
    pigment(
      ground(394, "#17100c") +
        `<g opacity=".7">${puff(60, 372, 46, 18) + puff(104, 388, 40, 14) + puff(546, 374, 46, 18) + puff(496, 390, 40, 13) + puff(300, 390, 50, 12)}</g>` +
        dark.paint +
        pale.paint +
        rimmed(
          [
            [236, 180, 30],
            [288, 224, 24],
            [350, 228, 18],
          ],
          "#17100c",
          "#e8a050",
          6,
        ) +
        limb(
          [
            [30, 344, 9],
            [120, 334, 9],
            [160, 330, 9],
          ],
          "#d8b070",
        ) +
        fill("M156 320 194 326 158 340Z", CREAM),
    ) +
    fineLines(
      dark.lines +
        pale.lines +
        stroke("M300 44V16M270 50 254 26M330 50 346 26M242 66 218 50M358 66 382 50", 8, "#f8e4b8") +
        stroke("M60 220C74 200 92 186 112 176M540 220C526 200 508 186 488 176", 5, "#17100c"),
    )
  );
};

const facesInGrass = () => {
  const watcher = (x, y, size, skin, light, mark, turn) =>
    face({
      at: [x, y],
      size,
      turn,
      isFront: true,
      hair: "short",
      skin,
      light,
      mark,
      eye: "#fffaf0",
    });
  const faces = [
    watcher(118, 256, 1.55, "#a4401c", "#f0a060", CREAM, -4),
    watcher(306, 276, 1.75, "#c86a30", "#fbc880", "#17100c", 0),
    watcher(492, 254, 1.55, "#a4401c", "#f0a060", CREAM, 5),
  ];
  const blades = (seed, count, low, high, width, colours) =>
    tufts(seed, count, -10, 380, 620, 40, 24, 0)
      .map(([x, y, lean], k) => {
        const tall = low + ((k * 37) % 100) * 0.01 * (high - low);
        const way = k % 2 ? 1 : -1;
        return limb(
          [
            [x, y + 10, width],
            [x + way * lean * 0.3, y - tall * 0.5, width * 0.8],
            [x + way * lean * 1.6, y - tall, 3],
          ],
          colours[k % colours.length],
        );
      })
      .join("");
  return (
    spray(300, 120, 320, 130, "#d8a058", 0.75) +
    pigment(
      limb(
        [
          [-10, 112, 12],
          [200, 98, 14],
          [420, 104, 14],
          [610, 88, 12],
        ],
        "#e8c890",
      ) +
        posed({
          at: [430, 62],
          size: 1,
          ...STANDING,
          look: -1,
          skin: "#f0c080",
          pelt: "#c2401c",
          arms: [
            [
              [16, -16],
              [26, -22],
            ],
            [
              [-4, -18],
              [-14, -10],
            ],
          ],
        }) +
        blades(5, 40, 180, 270, 13, ["#3a3416", "#2a2410"]) +
        painted(faces) +
        blades(11, 58, 80, 136, 14, ["#a88c30", "#6a6420", "#d0ac48"]) +
        [38, 210, 398, 566]
          .map((x, k) =>
            limb(
              [
                [x, 420, 15],
                [x + (k % 2 ? 8 : -6), 260, 13],
                [x + (k % 2 ? 26 : -18), 130, 4],
              ],
              "#d0ac48",
            ),
          )
          .join(""),
    ) +
    fineLines(
      lined(faces) +
        stroke("M376 32 470 20", 6, CREAM) +
        stroke("M500 84C516 82 532 86 546 82", 4, "#e8c890") +
        dots(
          [
            [90, 84],
            [130, 80],
            [170, 76],
            [210, 78],
            [250, 74],
          ],
          4.4,
          "#17100c",
        ),
    )
  );
};

const snaredGoat = () => {
  const goat = "#8c3a1c";
  const catcher = person({
    size: 0.74,
    skin: "#2a120a",
    light: "#a4562c",
    pelt: "#c8401c",
    hair: "bun",
    look: 1,
    hip: [92, 296],
    chest: [114, 234],
    head: [138, 190],
    arms: [
      [
        [150, 254],
        [190, 236],
      ],
      [
        [160, 234],
        [206, 212],
      ],
    ],
    legs: [
      [
        [58, 340],
        [18, 364],
        [10, 382],
      ],
      [
        [140, 326],
        [130, 378],
        [156, 386],
      ],
    ],
  });
  return (
    spray(360, 170, 280, 190, "#fbecc0", 0.7) +
    hand(50, 58, 0.58, -10, "#8c2a17") +
    pigment(
      ground(394, "#6a3414") +
        shaded(
          limbs(
            [
              [
                [316, 262, 82],
                [380, 216, 88],
                [440, 172, 74],
              ],
              [
                [446, 160, 52],
                [476, 122, 38],
                [492, 94, 38],
              ],
              [
                [488, 90, 40],
                [524, 104, 28],
                [550, 116, 20],
              ],
            ],
            goat,
          ),
          spray(400, 160, 90, 40, "#e89a60", 0.8) + spray(360, 280, 100, 40, "#f8e4c0", 0.85),
        ) +
        limbs(
          [
            [
              [446, 196, 34],
              [508, 208, 20],
              [528, 254, 12],
            ],
            [
              [436, 208, 32],
              [484, 248, 19],
              [490, 296, 12],
            ],
            [
              [306, 274, 48],
              [262, 312, 24],
              [218, 352, 13],
            ],
            [
              [320, 288, 46],
              [298, 338, 24],
              [262, 380, 13],
            ],
            [
              [288, 240, 16],
              [262, 218, 8],
            ],
            [
              [480, 92, 15],
              [452, 98, 8],
            ],
          ],
          goat,
        ) +
        limbs(
          [
            [
              [486, 76, 18],
              [456, 42, 15],
              [414, 40, 6],
            ],
            [
              [500, 74, 17],
              [484, 30, 14],
              [444, 12, 5],
            ],
            [
              [544, 124, 12],
              [548, 144, 10],
              [540, 162, 4],
            ],
          ],
          COAL,
        ) +
        limbs(
          [
            [
              [524, 248, 13],
              [530, 262, 12],
            ],
            [
              [490, 290, 13],
              [490, 304, 12],
            ],
            [
              [224, 346, 14],
              [212, 358, 12],
            ],
            [
              [266, 376, 14],
              [256, 386, 12],
            ],
          ],
          COAL,
        ) +
        catcher.paint +
        limb(
          [
            [196, 222, 11],
            [260, 150, 11],
            [350, 104, 11],
            [408, 112, 11],
          ],
          "#f8f0dc",
        ) +
        `<ellipse cx="478" cy="138" rx="78" ry="30" transform="rotate(28 478 138)" fill="none" stroke="#3a160c" stroke-width="17"/><ellipse cx="478" cy="138" rx="78" ry="30" transform="rotate(28 478 138)" fill="none" stroke="#f8f0dc" stroke-width="10"/>`,
    ) +
    fineLines(
      catcher.lines +
        dots([[508, 88]], 5.4, CREAM) +
        dots([[509, 88]], 2.6, COAL) +
        strokes(tufts(6, 34, 306, 186, 130, 70, -10, 9), 3.2, "#4a1a0c") +
        stroke(
          "M330 372 366 366M350 388 392 380M570 60 590 48M580 92 600 90M560 34 572 18",
          5,
          "#8c2a17",
        ) +
        [
          [420, 372],
          [470, 378],
          [560, 372],
        ]
          .map(([x, y]) => stroke(`M${x} ${y + 14}L${x + 6} ${y - 26}`, 8, "#5a2410"))
          .join(""),
    )
  );
};

export const TECHS = {
  "Melee Assault": { seed: 154, draw: grapplers },
  Ambush: { seed: 155, draw: facesInGrass },
  "Catching Animals": { seed: 156, draw: snaredGoat },
};
