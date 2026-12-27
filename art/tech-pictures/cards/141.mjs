import { face, lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
  BONE,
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
import { bulk, farHerd, hairs, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const overTheChargingBull = () => {
  const bull = [
    [
      [178, 256, 92],
      [270, 252, 104],
      [372, 246, 122],
    ],
    [
      [384, 226, 96],
      [448, 236, 62],
      [508, 276, 34],
    ],
    [
      [382, 286, 46],
      [446, 322, 23],
      [500, 338, 15],
    ],
    [
      [176, 276, 52],
      [122, 326, 24],
      [66, 336, 15],
    ],
  ];
  const farLegs = [
    [
      [350, 288, 44],
      [392, 346, 22],
      [438, 366, 14],
    ],
    [
      [206, 284, 46],
      [170, 346, 22],
      [122, 366, 14],
    ],
  ];
  const leaper = [
    [
      [262, 200, 14],
      [252, 166, 19],
      [268, 136, 27],
    ],
    [
      [288, 202, 14],
      [284, 168, 19],
      [276, 136, 27],
    ],
    [
      [272, 134, 46],
      [290, 102, 40],
      [326, 86, 44],
    ],
    [
      [326, 86, 38],
      [384, 82, 27],
      [430, 118, 17],
      [446, 122, 12],
    ],
    [
      [326, 86, 38],
      [376, 106, 27],
      [408, 150, 17],
      [424, 156, 12],
    ],
  ];
  const head = face({
    at: [246, 146],
    size: 0.74,
    turn: 196,
    look: -1,
    skin: STRAW,
    light: CHALK,
    hair: "short",
    mark: BLOOD,
    eye: CHALK,
  });
  const catcher = inPose("standing", {
    at: [54, 246],
    size: 0.62,
    skin: RED_OCHRE,
    light: STRAW,
    shade: BLOOD,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [30, -96],
        [54, -140],
      ],
      [
        [42, -84],
        [78, -120],
      ],
    ],
  });
  const watcher = (x, k) =>
    patch(
      `M${x - 24} 62C${x - 22} 34 ${x + 22} 34 ${x + 24} 62Z`,
      [CREAM, OCHRE, BLOOD, BONE][k % 4],
    ) +
    oval(x, 24, 13, 15, [CLAY, COAL, RUST][k % 3]) +
    patch(
      `M${x - 15} 22C${x - 16} 0 ${x + 16} 0 ${x + 15} 22 ${x + 6} 12 ${x - 6} 12 ${x - 15} 22Z`,
      COAL,
    );
  return (
    spray(320, 180, 300, 180, "#c98a2e", 0.7) +
    hand(548, 116, 0.46, 10, OCHRE) +
    pigment(
      patch("M-10-10H610V66H-10Z", SOOT) +
        Array.from({ length: 12 }, (unused, k) => watcher(26 + k * 50, k)).join("") +
        limb(
          [
            [-10, 66, 18],
            [300, 63, 18],
            [610, 67, 18],
          ],
          OCHRE,
        ) +
        patch(
          "M-10 366C150 354 440 356 610 368V420H-10Z",
          OCHRE,
          spray(300, 370, 300, 20, STRAW, 0.9),
        ) +
        limbs(farLegs, EARTH) +
        limb(
          [
            [140, 236, 13],
            [92, 208, 9],
            [54, 226, 14],
          ],
          COAL,
        ) +
        catcher.paint +
        bulk(bull, COAL, { light: HIDE, shade: "#0e0806" }) +
        limbs(
          [
            [
              [440, 206, 22],
              [458, 168, 17],
              [506, 152, 7],
            ],
            [
              [468, 212, 22],
              [510, 196, 17],
              [548, 172, 7],
            ],
          ],
          CREAM,
        ) +
        limb(
          [
            [426, 212, 20],
            [398, 200, 9],
          ],
          HIDE,
        ) +
        oval(514, 280, 15, 13, CLAY) +
        bulk(leaper, STRAW, { light: CHALK, shade: CLAY }) +
        patch(
          "M298 84C312 60 344 60 356 70L352 108C334 116 312 114 298 84Z",
          BLOOD,
          spray(320, 76, 24, 20, RUST, 1),
        ) +
        head.paint,
    ) +
    fineLines(
      catcher.lines +
        head.lines +
        oval(462, 236, 6, 5, CREAM) +
        hairs(
          [
            [
              [330, 230, 120],
              [400, 250, 110],
            ],
          ],
          6,
          46,
          [-6, 15],
          [HIDE, SOOT],
        ) +
        dots(
          [
            [206, 240],
            [226, 262],
            [200, 276],
            [236, 286],
            [256, 258],
            [180, 258],
          ],
          7,
          CREAM,
        ) +
        stroke("M170 162C176 108 208 84 246 82", 6, CREAM) +
        stroke("M150 156C158 100 192 68 238 64", 5, STRAW) +
        strokes(
          [
            [30, 386, 40, 2],
            [180, 392, 60, 0],
            [330, 384, 46, 3],
            [480, 392, 50, -2],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const ribbonDance = () => {
  const dancers = [
    [300, 236, 0.4, 1, COAL, CREAM],
    [150, 246, 0.46, 1, RED_OCHRE, CREAM],
    [450, 246, 0.46, -1, RED_OCHRE, CREAM],
    [66, 296, 0.56, 1, COAL, OCHRE],
    [534, 296, 0.56, -1, COAL, OCHRE],
    [196, 316, 0.6, 1, COAL, BLOOD],
    [404, 316, 0.6, -1, COAL, BLOOD],
  ].slice(1);
  const ribbons = [CREAM, BLOOD, BRIGHT, CREAM, COAL, BRIGHT];
  const heldAt = ([x, y, size, look]) => [x + 52 * size * look, y - 152 * size];
  const people = dancers.map(([x, y, size, look, skin, pelt], k) =>
    inPose("standing", {
      at: [x, y],
      size,
      look,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt,
      hair: ["bun", "long", "short"][k % 3],
      arms: [
        [
          [-26, -52],
          [-46, -18],
        ],
        [
          [36, -108],
          [52, -150],
        ],
      ],
    }),
  );
  const ribbon = ([x, y], k) =>
    limb(
      [
        [300, 44, 13],
        [300 + (x - 300) * 0.55, 60 + (y - 60) * 0.32, 13],
        [x, y, 11],
      ],
      ribbons[k],
    );
  const petals = around(9, 300, 42, 62, 24);
  return (
    spray(300, 200, 320, 200, "#f0c080", 0.8) +
    hand(44, 44, 0.46, -10, BLOOD) +
    farHerd([
      ["stag", 548, 52, 0.24, -1],
      ["stag", 108, 60, 0.2],
    ]) +
    pigment(
      patch(
        "M-10 372C20 280 130 256 300 254 470 256 580 280 610 372V420H-10Z",
        HIDE,
        spray(300, 320, 260, 60, CLAY, 0.9),
      ) +
        dancers
          .slice(0, 2)
          .map((one, k) => ribbon(heldAt(one), k))
          .join("") +
        painted(people.slice(0, 2)) +
        shaded(
          limb(
            [
              [300, 34, 26],
              [300, 378, 30],
            ],
            CREAM,
          ),
          spray(292, 200, 14, 180, CHALK, 1) + spray(316, 220, 12, 190, CLAY, 0.9),
        ) +
        dancers
          .slice(2)
          .map((one, k) => ribbon(heldAt(one), k + 2))
          .join("") +
        painted(people.slice(2)) +
        shaded(oval(300, 42, 62, 26, SOOT)) +
        petals
          .map(([x, y], k) =>
            shaded(
              oval(x, y, 18, 15, [RED_OCHRE, CREAM, BRIGHT][k % 3]),
              spray(x - 5, y - 5, 14, 10, [RUST, CHALK, STRAW][k % 3], 1),
            ),
          )
          .join(""),
    ) +
    fineLines(
      lined(people) +
        dots(petals, 4, HIDE) +
        strokes(
          [
            [288, 100, 24, 16],
            [288, 146, 24, 16],
            [287, 192, 26, 16],
            [287, 238, 26, 16],
            [286, 284, 28, 16],
            [286, 330, 28, 16],
          ],
          9,
          BLOOD,
        ) +
        dots(
          [
            [250, 376],
            [350, 380],
            [120, 392],
            [480, 390],
            [300, 396],
            [226, 278],
            [374, 278],
            [40, 372],
            [560, 374],
          ],
          6,
          OCHRE,
        ),
    )
  );
};

const fiveGodsOnThrones = () => {
  const falcon =
    patch(
      "M-26 34C-34-4-26-36 2-38 26-38 32-20 30-8L32 12C22 22 22 28 24 34Z",
      CREAM,
      spray(-16, -30, 30, 26, HIDE, 1) + spray(-24, 20, 22, 30, HIDE, 1),
    ) +
    patch("M24-14C48-14 58 6 48 24 42 12 34 12 24 12Z", BRIGHT) +
    oval(12, -10, 7, 6, STRAW) +
    oval(13, -10, 3.6, 3.6, COAL) +
    stroke("M10 0Q8 12 0 18", 5, COAL);
  const jackal =
    patch(
      "M-22 34C-30 4-26-16-20-26L-20-70-2-36 10-68 14-26 58-2 54 10 20 14 22 34Z",
      COAL,
      spray(10, -14, 30, 20, HIDE, 1),
    ) +
    oval(12, -10, 6, 4.6, STRAW) +
    limb(
      [
        [-12, -52, 7],
        [-10, -34, 7],
      ],
      RUST,
    );
  const cow =
    limbs(
      [
        [
          [-20, -22, 14],
          [-42, -46, 12],
          [-32, -78, 6],
        ],
        [
          [20, -22, 14],
          [42, -46, 12],
          [32, -78, 6],
        ],
      ],
      STRAW,
    ) +
    shaded(oval(0, -58, 24, 23, RED_OCHRE), spray(-6, -64, 18, 16, RUST, 1)) +
    limbs(
      [
        [
          [-20, -14, 15],
          [-44, -6, 9],
        ],
        [
          [20, -14, 15],
          [44, -6, 9],
        ],
      ],
      CLAY,
    ) +
    patch(
      "M-24-24C-10-32 10-32 24-24 26 0 18 18 16 34 8 44-8 44-16 34-18 18-26 0-24-24Z",
      CREAM,
      spray(-4, -14, 20, 24, CHALK, 1),
    ) +
    oval(0, 31, 14, 9, CLAY) +
    dots(
      [
        [-11, -6],
        [11, -6],
      ],
      4,
      COAL,
    );
  const lion =
    around(11, 0, -4, 32, 32)
      .map(([x, y]) => oval(x, y, 15, 15, EARTH))
      .join("") +
    shaded(oval(0, 0, 27, 28, OCHRE), spray(-6, -10, 24, 20, STRAW, 1)) +
    oval(-9, 13, 10, 8, CREAM) +
    oval(9, 13, 10, 8, CREAM) +
    patch("M-8 2H8L0 11Z", COAL) +
    dots(
      [
        [-11, -6],
        [11, -6],
      ],
      4,
      COAL,
    );
  const crocodile =
    patch(
      "M-28 34C-36 4-30-24-8-30 6-36 16-28 20-20L62-12C72-6 72 12 60 16L20 20 24 34Z",
      STRAW,
      spray(-20, 0, 34, 40, CLAY, 1) + spray(0, 30, 44, 18, HIDE, 1),
    ) +
    oval(6, -18, 7, 6, CHALK) +
    oval(7, -18, 3.4, 3.6, COAL) +
    stroke("M22 6 30 -1 36 7 43 0 49 7 56 0 62 6", 4.6, BLOOD) +
    dots(
      [
        [-14, -14],
        [-18, 0],
        [-14, 16],
        [0, 4],
      ],
      3.6,
      HIDE,
    );
  const gods = [
    [falcon, CREAM, BLOOD, RUST],
    [jackal, BRIGHT, BLOOD, CLAY],
    [cow, BLOOD, OCHRE, RUST],
    [lion, CREAM, BLOOD, HIDE],
    [crocodile, SOOT, OCHRE, RUST],
  ];
  const god = ([head, robe, throne, skin], k) => {
    const x = 66 + k * 117;
    return (
      patch(
        `M${x - 54} 116C${x - 40} 100 ${x + 40} 100 ${x + 54} 116L${x + 52} 342H${x - 52}Z`,
        throne,
        spray(x - 16, 150, 40, 70, CLAY, 0.8) + spray(x, 340, 70, 60, SOOT, 0.9),
      ) +
      patch(
        `M${x - 30} 152C${x - 14} 140 ${x + 14} 140 ${x + 30} 152L${x + 36} 336H${x - 36}Z`,
        robe,
        spray(x - 10, 250, 26, 60, robe === SOOT ? HIDE : CHALK, 0.8) +
          spray(x + 24, 320, 34, 50, SOOT, 0.6),
      ) +
      bulk(
        [
          [
            [x - 28, 158, 24],
            [x - 40, 200, 20],
            [x - 22, 234, 16],
          ],
          [
            [x + 28, 158, 24],
            [x + 40, 200, 20],
            [x + 22, 234, 16],
          ],
        ],
        skin,
        { light: STRAW, shade: SOOT },
      ) +
      placed(x, 108, 0.94, 0, head)
    );
  };
  return (
    spray(300, 160, 330, 170, "#a4683a", 0.6) +
    pigment(
      patch("M-10 336H610V420H-10Z", HIDE, spray(300, 340, 300, 16, CLAY, 1)) +
        gods.map(god).join("") +
        [50, 130, 210, 390, 470, 550]
          .map(
            (x, k) =>
              limb(
                [
                  [x - 16, 392, 22],
                  [x + 2, 380, 22],
                  [x + 18, 392, 13],
                ],
                k % 2 === 0 ? COAL : CREAM,
              ) + oval(x + 21, 392, 8, 8, COAL),
          )
          .join("") +
        limb(
          [
            [280, 392, 12],
            [320, 392, 12],
          ],
          BRIGHT,
        ) +
        blaze(300, 390, 0.3),
    ) +
    fineLines(
      gods
        .map((unused, k) => {
          const x = 66 + k * 117;
          return (
            dots(
              [-20, -10, 0, 10, 20].map((step) => [x + step, 158 - Math.abs(step) * 0.36 + 6]),
              4.6,
              k === 0 || k === 3 ? BLOOD : CREAM,
            ) +
            stroke(
              `M${x - 34} 310 ${x - 22} 300 ${x - 11} 310 ${x} 300 ${x + 11} 310 ${x + 22} 300 ${x + 34} 310`,
              5,
              k === 0 || k === 3 ? BLOOD : STRAW,
            )
          );
        })
        .join(""),
    )
  );
};

export const TECHS = {
  Entertainment: { seed: 420, draw: overTheChargingBull },
  Festivals: { seed: 421, draw: ribbonDance },
  Polytheism: { seed: 422, draw: fiveGodsOnThrones },
};
