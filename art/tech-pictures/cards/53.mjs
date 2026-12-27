import { ground } from "../background.mjs";
import { goat } from "../beasts.mjs";
import { face, lined, painted, person } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  chance,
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
import { farHerd } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { STANDING, posed } from "../small_parts.mjs";

const grapplers = () => {
  const dark = person({
    size: 1.02,
    skin: "#17100c",
    light: "#7a4a30",
    pelt: "#d8a04c",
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
    pelt: "#17100c",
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
    hand(52, 60, 0.58, -10, STRAW) +
    farHerd(
      [
        ["bison", 540, 80, 0.5, -1],
        ["bison", 474, 60, 0.38, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      ground(394, "#17100c") +
        `<g opacity=".7">${puff(60, 372, 46, 18) + puff(104, 388, 40, 14) + puff(546, 374, 46, 18) + puff(496, 390, 40, 13) + puff(300, 390, 50, 12)}</g>` +
        dark.paint +
        pale.paint +
        limb(
          [
            [236, 180, 30],
            [288, 224, 24],
            [350, 228, 18],
          ],
          COAL,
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
  const lurker = (x, y, size, skin) => {
    const looks = face({
      at: [x, y],
      size,
      isFront: true,
      skin,
      light: RUST,
      hair: "short",
      mark: CHALK,
    });
    return {
      paint: looks.paint,
      lines: looks.lines + placed(x, y, size, 0, stroke("M-20-10H20", 6, COAL)),
    };
  };
  const lurkers = [
    lurker(120, 262, 1.75, CLAY),
    lurker(304, 284, 2, RED_OCHRE),
    lurker(486, 260, 1.75, CLAY),
  ];
  const next = chance(23);
  const blades = (count, low, tall, colour) =>
    limbs(
      Array.from({ length: count }, (unused, k) => {
        const x = (k + next()) * (620 / count) - 10;
        const lean = (next() - 0.5) * 60;
        const top = low - tall * (0.7 + next() * 0.5);
        return [
          [x, 420, 17],
          [x + lean * 0.3, (420 + top) / 2, 14],
          [x + lean, top, 3],
        ];
      }),
      colour,
    );
  return (
    spray(300, 110, 330, 120, "#b8864e", 0.6) +
    farHerd(
      [
        ["stag", 92, 44, 0.26],
        ["stag", 148, 54, 0.2],
        ["bison", 236, 44, 0.42],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      limb(
        [
          [-10, 116, 16],
          [180, 104, 20],
          [400, 112, 20],
          [610, 98, 16],
        ],
        CLAY,
      ) +
        blades(24, 380, 250, SOOT) +
        blades(18, 380, 220, HIDE) +
        limbs(
          [
            [
              [36, 420, 11],
              [58, 150, 11],
            ],
            [
              [214, 420, 11],
              [204, 150, 11],
            ],
            [
              [574, 420, 11],
              [552, 150, 11],
            ],
          ],
          BRIGHT,
        ) +
        [
          [58, 150],
          [204, 150],
          [552, 150],
        ]
          .map(([x, y]) => fill(`M${x - 14} ${y}L${x} ${y - 46}L${x + 14} ${y}Z`, CHALK))
          .join("") +
        painted(lurkers) +
        blades(26, 420, 104, OCHRE) +
        blades(20, 420, 74, COAL) +
        blades(16, 420, 56, BRIGHT) +
        posed({
          at: [420, 66],
          size: 1.1,
          ...STANDING,
          skin: CREAM,
          pelt: RED_OCHRE,
          arms: [
            [
              [12, -38],
              [20, -52],
            ],
            [
              [-10, -38],
              [-6, -54],
            ],
          ],
        }) +
        limb(
          [
            [376, 8, 8],
            [470, 6, 8],
          ],
          STRAW,
        ),
    ) +
    fineLines(
      lined(lurkers) +
        dots(
          [
            [368, 124],
            [340, 118],
            [312, 124],
            [284, 116],
            [256, 122],
          ],
          5,
          SOOT,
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
