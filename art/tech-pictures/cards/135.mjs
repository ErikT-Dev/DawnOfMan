import { lined, painted } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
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
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { rider } from "../realm_parts.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const gallopingHorse = (x, y, size, look, turn, colours) => {
  const { coat, light, shade = SOOT, far, mane } = colours;
  return placed(
    x,
    y,
    size,
    turn,
    limbs(
      [
        [
          [-80, 14, 46],
          [-104, 62, 22],
          [-146, 74, 14],
        ],
        [
          [56, 10, 38],
          [104, 50, 19],
          [92, 82, 12],
        ],
      ],
      far,
    ) +
      limb(
        [
          [-120, -16, 24],
          [-166, -38, 24],
          [-204, -24, 8],
        ],
        mane,
      ) +
      bulk(
        [
          [
            [-92, 4, 72],
            [-20, 2, 62],
            [52, -8, 70],
          ],
          [
            [60, -18, 60],
            [106, -66, 42],
            [122, -84, 36],
          ],
          [
            [118, -86, 42],
            [148, -58, 36],
            [168, -34, 34],
            [172, -28, 31],
          ],
          [
            [-98, 10, 58],
            [-138, 42, 26],
            [-176, 40, 16],
            [-196, 62, 11],
          ],
          [
            [62, 8, 46],
            [112, 34, 23],
            [152, 26, 15],
            [164, 48, 11],
          ],
        ],
        coat,
        { light, shade },
      ) +
      limb(
        [
          [126, -108, 12],
          [102, -98, 22],
          [70, -58, 28],
          [34, -30, 12],
        ],
        mane,
      ) +
      limbs(
        [
          [
            [112, -98, 13],
            [108, -117, 5],
          ],
          [
            [125, -98, 12],
            [127, -116, 5],
          ],
        ],
        coat,
      ) +
      oval(134, -80, 5, 4.4, coat === COAL ? CREAM : COAL),
    look,
  );
};

const rollAtGallop = () => {
  const rider = inPose("sitting", {
    at: [326, 194],
    size: 0.8,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    chest: [26, -70],
    head: [50, -124],
    legs: [
      [
        [52, 30],
        [26, 86],
        [50, 96],
      ],
      [
        [52, 34],
        [24, 88],
        [50, 100],
      ],
    ],
    arms: [
      [
        [60, -40],
        [96, -26],
      ],
      [
        [70, -112],
        [100, -168],
      ],
    ],
  });
  return (
    spray(300, 180, 300, 190, "#c2562f", 0.6) +
    hand(562, 46, 0.5, 10, OCHRE) +
    farHerd([["stag", 466, 62, 0.24, -1]], CLAY, 0.6) +
    pigment(
      patch(
        "M-10 372C120 330 280 356 420 338 500 330 560 336 610 330V420H-10Z",
        SOOT,
        spray(300, 350, 300, 24, HIDE, 1),
      ) +
        gallopingHorse(320, 252, 1.18, -1, 7, {
          coat: CREAM,
          light: CHALK,
          shade: CLAY,
          far: CLAY,
          mane: COAL,
        }) +
        patch("M284 200 368 198 374 244 290 246Z", BLOOD, spray(314, 206, 40, 20, RUST, 1)) +
        rider.paint +
        placed(
          244,
          52,
          1,
          -20,
          limb(
            [
              [-52, 0, 34],
              [52, 0, 34],
            ],
            STRAW,
          ) +
            spray(-6, -10, 60, 12, CHALK, 1) +
            shaded(oval(54, 0, 9, 17, HIDE)) +
            limb(
              [
                [0, -14, 13],
                [0, 14, 13],
              ],
              RED_OCHRE,
            ),
        ),
    ) +
    fineLines(
      rider.lines +
        stroke("M118 250C160 246 210 214 248 176", 4.4, SOOT) +
        strokes(
          [
            [520, 130, 50, 6],
            [500, 156, 60, 6],
            [530, 184, 44, 4],
          ],
          6,
          CREAM,
        ) +
        dots(
          [
            [430, 352],
            [462, 344],
            [404, 364],
            [490, 358],
            [380, 350],
          ],
          6,
          CLAY,
        ) +
        strokes(
          [
            [60, 380, 30, -4],
            [160, 376, 34, 0],
            [260, 384, 30, 2],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const loweredLances = () => {
  const horseman = (x, y, colours, skin, light, pelt, plume) => {
    const man = inPose("sitting", {
      at: [x - 14, y - 34],
      size: 0.68,
      skin,
      light,
      pelt,
      hair: "short",
      chest: [14, -72],
      head: [34, -128],
      legs: [
        [
          [44, 34],
          [22, 84],
          [46, 94],
        ],
        [
          [46, 36],
          [20, 86],
          [46, 96],
        ],
      ],
      arms: [
        [
          [44, -44],
          [72, -26],
        ],
        [
          [34, -34],
          [64, -18],
        ],
      ],
    });
    return {
      paint:
        gallopingHorse(x, y, 0.92, 1, -2, colours) +
        man.paint +
        limb(
          [
            [x + 26, y - 154, 12],
            [x + 2, y - 162, 20],
            [x - 22, y - 146, 16],
            [x - 32, y - 116, 7],
          ],
          plume,
        ) +
        limb(
          [
            [x - 90, y - 66, 10],
            [x + 186, y - 36, 9],
          ],
          OCHRE,
        ) +
        patch(
          `M${x + 178} ${y - 48}L${x + 224} ${y - 31}L${x + 176} ${y - 23}Z`,
          "#8d8073",
          spray(x + 190, y - 40, 20, 8, CHALK, 1),
        ),
      lines: man.lines,
    };
  };
  const men = [
    horseman(
      376,
      178,
      { coat: HIDE, light: CLAY, far: EARTH, mane: COAL },
      COAL,
      HIDE,
      CREAM,
      CREAM,
    ),
    horseman(
      266,
      230,
      { coat: COAL, light: EARTH, far: SOOT, mane: SOOT },
      RUST,
      STRAW,
      OCHRE,
      BRIGHT,
    ),
    horseman(
      156,
      290,
      { coat: RED_OCHRE, light: RUST, shade: BLOOD, far: BLOOD, mane: COAL },
      COAL,
      HIDE,
      CREAM,
      OCHRE,
    ),
  ];
  return (
    spray(300, 330, 320, 90, "#c98a2e", 0.4) +
    hand(44, 46, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 150, 60, 0.24],
      ["stag", 206, 72, 0.2],
    ]) +
    pigment(
      patch(
        "M-10 352C150 340 440 346 610 330V420H-10Z",
        OCHRE,
        spray(300, 352, 300, 20, STRAW, 1) + spray(300, 410, 300, 30, HIDE, 0.8),
      ) + painted(men),
    ) +
    fineLines(
      lined(men) +
        strokes(tufts(5, 44, 10, 396, 580, 10, 3, -16), 3.4, HIDE) +
        dots(
          [
            [430, 352],
            [460, 340],
            [500, 350],
            [540, 330],
            [400, 372],
            [560, 360],
          ],
          6,
          CLAY,
        ),
    )
  );
};

const clingingRider = () => {
  const horse =
    limbs(
      [
        [
          [170, 236, 44],
          [150, 300, 22],
          [118, 330, 15],
          [112, 352, 16],
        ],
        [
          [348, 236, 42],
          [356, 306, 21],
          [350, 372, 15],
          [366, 380, 15],
        ],
      ],
      SOOT,
    ) +
    limb(
      [
        [138, 166, 27],
        [98, 200, 28],
        [84, 290, 10],
      ],
      CREAM,
    ) +
    bulk(
      [
        [
          [178, 200, 98],
          [262, 206, 88],
          [350, 196, 100],
        ],
        [
          [366, 176, 88],
          [416, 112, 62],
          [444, 72, 46],
        ],
        [
          [440, 76, 52],
          [488, 112, 42],
          [522, 144, 36],
        ],
        [
          [172, 226, 68],
          [196, 296, 28],
          [188, 366, 17],
          [206, 380, 17],
        ],
        [
          [362, 220, 60],
          [424, 262, 27],
          [414, 322, 16],
          [430, 334, 15],
        ],
      ],
      COAL,
      {
        light: EARTH,
        shade: COAL,
        more:
          spray(196, 176, 60, 50, CREAM, 0.95) +
          dots(
            [
              [166, 176],
              [188, 156],
              [210, 180],
              [184, 200],
              [222, 158],
              [160, 206],
              [232, 196],
            ],
            9,
            CREAM,
          ),
      },
    ) +
    limb(
      [
        [446, 36, 20],
        [408, 52, 34],
        [376, 104, 34],
        [340, 140, 15],
      ],
      CREAM,
    ) +
    limbs(
      [
        [
          [430, 56, 17],
          [424, 24, 6],
        ],
        [
          [448, 52, 16],
          [450, 20, 6],
        ],
      ],
      COAL,
    ) +
    oval(462, 86, 7, 6, CREAM) +
    oval(464, 86, 3, 3, COAL) +
    oval(528, 142, 4, 5, HIDE);
  const rider = inPose("sitting", {
    at: [258, 146],
    size: 1.02,
    skin: RED_OCHRE,
    light: STRAW,
    shade: BLOOD,
    pelt: OCHRE,
    hair: "long",
    chest: [42, -46],
    head: [92, -82],
    legs: [
      [
        [52, 36],
        [24, 96],
        [52, 108],
      ],
      [
        [54, 40],
        [22, 100],
        [52, 114],
      ],
    ],
    arms: [
      [
        [88, -10],
        [136, -20],
      ],
      [
        [80, 0],
        [128, 6],
      ],
    ],
  });
  const friend = (x, y, pelt, skin) =>
    inPose("standing", {
      at: [x, y],
      size: 0.48,
      skin,
      light: HIDE,
      pelt,
      hair: "bun",
      arms: [
        [
          [-26, -100],
          [-6, -150],
        ],
        [
          [34, -100],
          [48, -150],
        ],
      ],
    });
  const friends = [friend(36, 314, CREAM, COAL), friend(544, 316, BLOOD, COAL)];
  return (
    spray(300, 160, 300, 190, "#f0dcae", 0.5) +
    hand(48, 48, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 140, 70, 0.24],
      ["bison", 560, 60, 0.5, -1],
    ]) +
    pigment(
      patch("M-10 378C150 368 440 370 610 380V420H-10Z", HIDE) +
        painted(friends) +
        horse +
        rider.paint,
    ) +
    fineLines(
      rider.lines +
        lined(friends) +
        stroke("M514 128C470 140 420 150 388 140M514 128 500 104", 5, CLAY) +
        strokes(
          [
            [60, 230, 34, 4],
            [54, 254, 30, 4],
          ],
          6,
          BLOOD,
        ) +
        strokes(tufts(6, 34, 14, 394, 560, 10, 2, -14), 3, OCHRE),
    )
  );
};

export const TECHS = {
  "Horse Messenger": { seed: 404, draw: rollAtGallop },
  Cavalry: { seed: 405, draw: loweredLances },
  "Horseback Riding": { seed: 406, draw: clingingRider },
};
