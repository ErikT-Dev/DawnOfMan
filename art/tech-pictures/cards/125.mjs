import { lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import {
  H,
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
  BRIGHT,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, grass, hairs, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const sharpenedStakes = () => {
  const stake = (x, k) => {
    const top = 104 + ((k * 37) % 5) * 8;
    return patch(
      `M${x - 23} 396V${top + 46}C${x - 14} ${top + 26} ${x - 6} ${top + 12} ${x} ${top - 8} ${x + 6} ${top + 12} ${x + 14} ${top + 26} ${x + 23} ${top + 46}V396Z`,
      [HIDE, EARTH, CLAY][k % 3],
      spray(x - 6, top + 14, 20, 36, STRAW, 1) +
        spray(x - 10, 250, 10, 120, CLAY, 0.7) +
        spray(x + 18, 280, 12, 150, SOOT, 0.7),
    );
  };
  const lookout = inPose("front", {
    at: [440, 188],
    size: 0.82,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [-46, -60],
        [-56, -20],
      ],
      [
        [48, -70],
        [70, -104],
      ],
    ],
  });
  return (
    spray(260, 60, 320, 110, "#e8c27a", 0.4) +
    hand(44, 46, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 150, 62, 0.28],
      ["stag", 214, 74, 0.2],
      ["bison", 300, 62, 0.55],
    ]) +
    pigment(
      limbs(
        [
          [
            [346, 380, 21],
            [350, 42, 19],
          ],
          [
            [536, 380, 21],
            [530, 42, 19],
          ],
        ],
        SOOT,
      ) +
        patch(
          "M316 48C370 30 410 16 440-4 474 16 516 30 566 48 480 60 400 60 316 48Z",
          BLOOD,
          spray(400, 26, 90, 26, RUST, 1),
        ) +
        limb(
          [
            [500, 220, 9],
            [496, 40, 8],
          ],
          HIDE,
        ) +
        lookout.paint +
        [24, 72, 120, 168, 216, 264, 312, 572].map(stake).join("") +
        patch(
          "M340 188C400 180 480 180 540 188V396H340Z",
          BLOOD,
          spray(400, 200, 110, 50, RUST, 1) + spray(440, 400, 130, 60, SOOT, 0.9),
        ) +
        limbs(
          [
            [
              [330, 220, 21],
              [550, 220, 21],
            ],
            [
              [330, 336, 21],
              [550, 336, 21],
            ],
          ],
          BRIGHT,
        ) +
        limbs(
          [
            [
              [-10, 214, 14],
              [150, 220, 14],
              [328, 214, 14],
            ],
            [
              [-10, 330, 14],
              [150, 336, 14],
              [328, 330, 14],
            ],
            [
              [548, 214, 14],
              [612, 218, 14],
            ],
            [
              [548, 330, 14],
              [612, 334, 14],
            ],
          ],
          CREAM,
        ) +
        patch(
          "M104 140C122 132 146 134 158 142 162 170 156 190 160 214 146 200 140 206 132 226 126 204 116 206 106 216 110 190 102 166 104 140Z",
          RED_OCHRE,
          spray(122, 150, 26, 26, RUST, 1),
        ) +
        patch("M-10 382C150 374 440 376 610 384V420H-10Z", SOOT),
    ) +
    fineLines(
      within(fill("M0-10H600V186H0Z", COAL), lookout.lines) +
        strokes(
          [24, 72, 168, 216, 264, 312].flatMap((x) => [
            [x - 8, 206, 14, 18],
            [x - 8, 322, 14, 18],
          ]),
          5,
          HIDE,
        ) +
        stroke("M388 240V324M440 240V324M492 240V324", 6, SOOT) +
        dots(
          [
            [364, 220],
            [414, 220],
            [466, 220],
            [516, 220],
            [364, 336],
            [414, 336],
            [466, 336],
            [516, 336],
          ],
          5,
          SOOT,
        ) +
        strokes(
          [
            [350, 38, 14, -10],
            [390, 22, 14, -10],
            [476, 14, 14, 10],
            [518, 32, 14, 8],
          ],
          6,
          OCHRE,
        ) +
        grass(8, 396, CLAY),
    )
  );
};

const housesInRing = () => {
  const house = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-46-8H46L42 46C20 52-20 52-42 46Z",
        CREAM,
        spray(-16, 6, 40, 26, CHALK, 1) + spray(10, 52, 60, 20, CLAY, 0.9),
      ) +
        patch("M-14 50V18C-12 4 12 4 14 18V50Z", COAL) +
        patch(
          "M-68 2C-44-24-20-52 0-82 20-52 44-24 68 2 30 14-30 14-68 2Z",
          BRIGHT,
          spray(-20, -34, 40, 34, CHALK, 0.9) + spray(20, 10, 70, 18, HIDE, 1),
        ) +
        stroke("M0-74-40 0M0-74-14 6M0-74 14 6M0-74 40 0", 4, HIDE),
    );
  const people = [
    [216, 216, 1, COAL, CREAM],
    [388, 220, -1, OCHRE, SOOT],
    [232, 306, 1, OCHRE, COAL],
    [372, 304, -1, COAL, OCHRE],
  ].map(([x, y, look, skin, pelt]) =>
    inPose("standing", {
      at: [x, y],
      size: 0.32,
      look,
      skin,
      light: skin === COAL ? HIDE : CHALK,
      pelt,
      hair: "short",
      arms: [
        [
          [30, -50],
          [56, -60],
        ],
        [
          [34, -40],
          [58, -30],
        ],
      ],
    }),
  );
  return (
    spray(300, 210, 320, 210, "#b0784a", 0.6) +
    farHerd(
      [
        ["stag", 48, 62, 0.22],
        ["stag", 552, 60, 0.22, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      patch(
        "M40 236C44 140 160 84 300 82S556 140 560 236 440 392 300 394 36 330 40 236Z",
        BLOOD,
        spray(300, 200, 200, 100, RUST, 1) + spray(300, 392, 260, 50, SOOT, 0.7),
      ) +
        patch("M262 420C276 370 280 330 282 290H318C320 330 326 370 340 420Z", CLAY) +
        house(300, 92, 0.92) +
        house(162, 122, 0.94) +
        house(438, 122, 0.94) +
        house(72, 206, 1) +
        house(528, 206, 1) +
        house(110, 326, 1.12) +
        house(490, 326, 1.12) +
        shaded(
          oval(300, 246, 50, 32, "#a89c8c"),
          spray(286, 230, 40, 20, CHALK, 1) + spray(306, 276, 50, 16, SOOT, 0.8),
        ) +
        oval(300, 242, 32, 17, COAL) +
        painted(people) +
        limbs(
          [
            [
              [246, 408, 17],
              [248, 350, 15],
            ],
            [
              [354, 408, 17],
              [352, 350, 15],
            ],
          ],
          CREAM,
        ),
    ) +
    `<g opacity=".7">${softly(
      [
        [
          [162, 40, 10],
          [172, 18, 16],
          [160, -6, 20],
        ],
        [
          [438, 40, 10],
          [430, 18, 16],
          [442, -6, 20],
        ],
      ],
      CREAM,
      4,
    )}</g>` +
    fineLines(
      lined(people) +
        dots(around(18, 300, 246, 62, 42), 4, CREAM) +
        dots(
          [
            [286, 244],
            [308, 248],
          ],
          3,
          CREAM,
        ) +
        dots(
          [
            [180, 270],
            [420, 270],
            [200, 350],
            [400, 350],
            [160, 210],
            [440, 210],
            [260, 180],
            [340, 180],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const campWithHungDeer = () => {
  const deer = [
    [
      [424, 108, 28],
      [418, 150, 52],
      [420, 200, 60],
      [424, 246, 50],
    ],
    [
      [424, 250, 40],
      [420, 286, 27],
    ],
    [
      [420, 284, 32],
      [430, 318, 22],
      [436, 334, 14],
    ],
    [
      [412, 122, 24],
      [416, 84, 11],
      [420, 60, 8],
    ],
    [
      [440, 120, 22],
      [430, 84, 11],
      [424, 60, 8],
    ],
  ];
  return (
    spray(330, 330, 200, 130, "#e8a050", 0.6) +
    hand(46, 48, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 300, 84, 0.28],
      ["stag", 262, 98, 0.2],
    ]) +
    pigment(
      patch("M-10 374C150 366 440 368 610 376V420H-10Z", SOOT) +
        patch(
          "M56 382C110 270 160 180 214 92 236 180 252 280 262 382Z",
          COAL,
          spray(210, 330, 90, 70, HIDE, 1),
        ) +
        limb(
          [
            [214, 70, 15],
            [264, 386, 17],
          ],
          HIDE,
        ) +
        patch(
          "M-6 382C60 260 130 150 192 60L236 84C186 180 130 280 84 382Z",
          CREAM,
          spray(110, 180, 60, 100, CHALK, 1) + spray(60, 380, 90, 60, CLAY, 0.9),
        ) +
        limb(
          [
            [180, 56, 15],
            [244, 88, 17],
          ],
          HIDE,
        ) +
        bulk(
          [
            [
              [128, 366, 34],
              [168, 354, 44],
              [206, 364, 36],
            ],
            [
              [206, 366, 30],
              [228, 374, 22],
              [242, 380, 13],
            ],
            [
              [126, 370, 20],
              [140, 386, 14],
              [180, 388, 11],
            ],
          ],
          OCHRE,
          { light: CHALK, shade: HIDE },
        ) +
        limb(
          [
            [204, 354, 13],
            [194, 366, 10],
          ],
          HIDE,
        ) +
        limbs(
          [
            [
              [430, 28, 13],
              [350, 200, 15],
              [322, 386, 17],
            ],
            [
              [412, 28, 13],
              [486, 200, 15],
              [518, 386, 17],
            ],
          ],
          HIDE,
        ) +
        limb(
          [
            [408, 44, 15],
            [434, 46, 15],
          ],
          CREAM,
        ) +
        limbs(
          [
            [
              [402, 236, 18],
              [390, 268, 11],
              [398, 292, 8],
            ],
            [
              [444, 236, 18],
              [456, 268, 11],
              [448, 292, 8],
            ],
          ],
          EARTH,
        ) +
        bulk(deer, RED_OCHRE, { light: RUST, shade: SOOT }) +
        limb(
          [
            [404, 150, 9],
            [401, 196, 17],
            [408, 240, 9],
          ],
          CREAM,
        ) +
        limbs(
          [
            [
              [412, 300, 13],
              [392, 296, 15],
              [380, 304, 4],
            ],
            [
              [440, 298, 13],
              [460, 294, 15],
              [472, 302, 4],
            ],
          ],
          RUST,
        ) +
        limbs(
          [
            [
              [418, 312, 9],
              [388, 326, 9],
              [376, 356, 6],
            ],
            [
              [392, 326, 7],
              [370, 320, 5],
            ],
            [
              [442, 308, 9],
              [470, 324, 9],
              [480, 356, 6],
            ],
            [
              [468, 324, 7],
              [490, 316, 5],
            ],
          ],
          CREAM,
        ) +
        limbs(
          [
            [
              [552, 388, 10],
              [544, 90, 10],
            ],
            [
              [584, 388, 10],
              [580, 74, 10],
            ],
          ],
          CLAY,
        ) +
        [
          [543, 58],
          [580, 42],
        ]
          .map(([x, y]) =>
            patch(
              `M${x} ${y - 36}C${x + 18} ${y - 8} ${x + 16} ${y + 12} ${x + 6} ${y + 38}H${x - 6}C${x - 16} ${y + 12} ${x - 18} ${y - 8} ${x} ${y - 36}Z`,
              "#6d6157",
              spray(x - 6, y - 6, 12, 30, CHALK, 1),
            ),
          )
          .join("") +
        limbs(
          [
            [
              [286, 390, 15],
              [352, 376, 13],
            ],
            [
              [290, 376, 13],
              [354, 390, 15],
            ],
          ],
          COAL,
        ),
    ) +
    blaze(318, 380, 0.78) +
    fineLines(
      hairs(deer.slice(0, 1), 4, 26, [-2, 12], [SOOT, OCHRE]) +
        stroke("M28 350Q62 356 98 350M76 264Q106 278 140 268M128 178Q154 196 184 188", 7, BLOOD) +
        stroke("M222 368 230 370", 3, COAL) +
        oval(424, 306, 5, 4.4, CREAM) +
        dots([[424, 307]], 2.4, COAL) +
        dots([[436, 338]], 4, COAL) +
        dots(
          [
            [290, 270],
            [340, 262],
            [302, 240],
            [350, 300],
            [282, 300],
          ],
          5,
          BRIGHT,
        ) +
        strokes(
          [
            [546, 150, 14, 4],
            [546, 164, 14, 4],
            [574, 150, 14, 4],
            [574, 164, 14, 4],
          ],
          5,
          BLOOD,
        ) +
        dots(
          [
            [40, 398],
            [110, 400],
            [400, 394],
            [460, 398],
          ],
          5,
          CLAY,
        ),
    )
  );
};

export const TECHS = {
  Palisade: { seed: 374, draw: sharpenedStakes },
  Village: { seed: 375, draw: housesInRing },
  "Hunting Camp": { seed: 376, draw: campWithHungDeer },
};
