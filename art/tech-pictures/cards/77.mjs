import { ground } from "../background.mjs";
import { openHand } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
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
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, fist, hairs, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, within } from "../shapes.mjs";

const houndAfterHare = () => {
  const hound = [
    [
      [146, 176, 60],
      [220, 172, 56],
      [290, 176, 84],
      [318, 166, 76],
    ],
    [
      [322, 152, 52],
      [364, 120, 42],
      [380, 112, 42],
    ],
    [
      [382, 112, 40],
      [414, 120, 28],
      [450, 130, 17],
    ],
    [
      [368, 98, 18],
      [334, 86, 15],
      [316, 98, 8],
    ],
    [
      [312, 192, 42],
      [370, 212, 23],
      [424, 216, 15],
      [446, 222, 13],
    ],
    [
      [292, 200, 42],
      [340, 242, 23],
      [392, 258, 15],
      [414, 266, 13],
    ],
    [
      [148, 182, 58],
      [98, 224, 30],
      [52, 214, 17],
      [22, 236, 13],
    ],
    [
      [164, 190, 54],
      [124, 250, 28],
      [74, 258, 16],
      [46, 282, 13],
    ],
    [
      [122, 164, 18],
      [74, 128, 12],
      [34, 126, 6],
    ],
  ];
  const farLimbs = [
    [
      [548, 210, 14],
      [524, 176, 13],
      [512, 162, 5],
    ],
    [
      [474, 268, 34],
      [446, 298, 15],
      [424, 296, 10],
    ],
    [
      [540, 252, 18],
      [574, 266, 11],
      [594, 262, 8],
    ],
  ];
  const hare = [
    [
      [478, 262, 46],
      [518, 246, 48],
      [544, 236, 34],
    ],
    [
      [552, 224, 36],
      [574, 226, 21],
    ],
    [
      [556, 208, 14],
      [542, 168, 13],
      [534, 152, 5],
    ],
    [
      [486, 276, 32],
      [470, 312, 14],
      [446, 318, 10],
    ],
    [
      [532, 256, 18],
      [560, 280, 11],
      [582, 284, 8],
    ],
  ];
  const whistler = inPose("standing", {
    at: [214, 340],
    size: 0.44,
    skin: BLOOD,
    light: RUST,
    pelt: COAL,
    hair: "short",
    arms: [
      [
        [50, -96],
        [50, -136],
      ],
      [
        [30, -40],
        [44, -4],
      ],
    ],
  });
  return (
    spray(280, 180, 320, 170, "#fbecc0", 0.75) +
    pigment(
      limbs(farLimbs, EARTH) +
        bulk(hare, HIDE, { light: CLAY, shade: SOOT }) +
        oval(456, 252, 12, 11, CHALK) +
        shaded(
          limbs(hound, COAL),
          spray(300, 214, 60, 26, CLAY, 0.95) +
            spray(432, 134, 40, 16, CLAY, 0.9) +
            spray(404, 222, 60, 18, CLAY, 0.7),
        ) +
        whistler.paint +
        ground(406, EARTH),
    ) +
    fineLines(
      whistler.lines +
        hairs(hare.slice(0, 1), 4, 26, [-8, 5], [SOOT, OCHRE]) +
        oval(396, 108, 6, 5, STRAW) +
        dots([[397, 108]], 2.6, COAL) +
        stroke("M418 134 446 138", 4, CREAM) +
        stroke("M344 124 372 150", 9, RED_OCHRE) +
        oval(564, 222, 5, 4, CREAM) +
        dots([[565, 222]], 2.8, COAL) +
        stroke(
          "M250 268 274 258M254 282H282M250 296 274 304M30 170H90M12 190H60M180 236H240M420 180 450 176M560 312 590 316M4 316H50",
          6,
          HIDE,
        ),
    )
  );
};

const sittingDog = () => {
  const coat = { light: CHALK, shade: HIDE };
  const body = [
    [
      [270, 130, 92],
      [292, 206, 112],
      [334, 280, 146],
      [352, 326, 140],
    ],
    [
      [272, 230, 74],
      [262, 306, 46],
      [258, 374, 36],
      [234, 386, 27],
    ],
    [
      [372, 330, 96],
      [346, 382, 38],
      [306, 388, 30],
    ],
  ];
  const head = [
    [
      [272, 118, 100],
      [226, 128, 74],
      [166, 142, 42],
    ],
    [
      [244, 84, 36],
      [226, 26, 10],
    ],
    [
      [298, 86, 38],
      [318, 24, 10],
    ],
  ];
  const tail = [
    [
      [404, 362, 34],
      [462, 344, 32],
      [496, 290, 28],
      [474, 240, 24],
      [436, 250, 20],
      [440, 278, 12],
    ],
  ];
  const palm = openHand({
    at: [430, 128],
    size: 0.9,
    turn: -118,
    flip: -1,
    skin: COAL,
    light: HIDE,
    long: 240,
  });
  return (
    spray(300, 220, 270, 210, "#e0a878", 0.6) +
    hand(50, 60, 0.6, -10, BLOOD) +
    farHerd([
      ["stag", 88, 190, 0.28],
      ["stag", 144, 210, 0.2],
    ]) +
    pigment(
      patch(
        "M-10 376C120 360 420 368 610 378V420H-10Z",
        EARTH,
        spray(300, 380, 260, 20, HIDE, 0.9),
      ) +
        limb(
          [
            [302, 240, 60],
            [306, 310, 42],
            [304, 372, 32],
            [286, 382, 24],
          ],
          CLAY,
        ) +
        bulk(tail, CREAM, coat) +
        bulk(body, CREAM, coat) +
        bulk(head, CREAM, coat) +
        within(limbs(body, COAL), oval(396, 276, 52, 46, HIDE)) +
        within(limbs(head, COAL), fill("M268-10H360V120C320 130 280 110 268 70Z", HIDE)) +
        limb(
          [
            [186, 162, 13],
            [186, 186, 18],
            [182, 196, 14],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [232, 178, 16],
            [280, 188, 18],
            [334, 172, 16],
          ],
          BLOOD,
        ) +
        oval(276, 206, 14, 14, OCHRE) +
        palm.paint +
        limb(
          [
            [62, 376, 17],
            [146, 370, 17],
          ],
          CHALK,
        ) +
        [
          [54, 364],
          [52, 384],
          [154, 360],
          [156, 380],
        ]
          .map(([x, y]) => oval(x, y, 13, 12, CHALK))
          .join(""),
    ) +
    fineLines(
      palm.lines +
        hairs(body, 4, 30, [6, 14], [CLAY, BONE]) +
        oval(230, 112, 9, 10, COAL) +
        dots([[227, 109]], 3, CHALK) +
        oval(152, 134, 17, 13, COAL) +
        stroke("M156 156Q190 168 216 152", 6, COAL) +
        strokes(
          [
            [244, 380, 0, 10],
            [256, 378, 0, 10],
            [316, 382, 0, 9],
            [328, 380, 0, 9],
          ],
          5,
          SOOT,
        ) +
        strokes(
          [
            [520, 252, 22, -12],
            [530, 284, 26, 0],
            [500, 218, 14, -20],
          ],
          7,
          CREAM,
        ),
    )
  );
};

const meatForTheWolf = () => {
  const giver = fist({
    at: [160, 156],
    size: 0.92,
    turn: 16,
    skin: RUST,
    light: STRAW,
    elbow: [-230, -40],
  });
  const wolf = [
    [
      [548, 210, 100],
      [470, 226, 104],
      [392, 246, 104],
    ],
    [
      [400, 240, 92],
      [346, 220, 76],
      [312, 226, 70],
    ],
    [
      [318, 226, 66],
      [276, 248, 44],
      [236, 264, 26],
    ],
    [
      [384, 280, 58],
      [330, 346, 32],
      [252, 364, 26],
    ],
    [
      [560, 230, 84],
      [556, 306, 40],
      [536, 366, 28],
      [506, 374, 20],
    ],
  ];
  const ears = [
    [
      [320, 200, 32],
      [314, 146, 9],
    ],
    [
      [354, 200, 34],
      [364, 148, 9],
    ],
  ];
  const eyes = [
    [330, 40],
    [430, 62],
    [520, 34],
    [560, 96],
    [380, 104],
  ];
  return (
    spray(130, 370, 330, 200, "#c2662f", 0.75) +
    farHerd([["stag", 60, 40, 0.2]], CLAY, 0.4) +
    pigment(
      limbs(
        [
          [
            [420, 280, 48],
            [404, 344, 28],
            [340, 378, 22],
          ],
          [
            [590, 180, 44],
            [616, 260, 40],
            [600, 330, 14],
          ],
        ],
        CLAY,
      ) +
        limbs(ears, BONE) +
        bulk(wolf, BONE, { light: CHALK, shade: HIDE }) +
        limb(
          [
            [150, 160, 18],
            [262, 206, 15],
          ],
          CHALK,
        ) +
        [
          [266, 198],
          [262, 214],
        ]
          .map(([x, y]) => oval(x, y, 11, 10, CHALK))
          .join("") +
        shaded(
          oval(204, 180, 46, 33, RED_OCHRE, 'transform="rotate(22 204 180)"'),
          spray(196, 164, 34, 18, RUST, 1) + spray(210, 206, 40, 18, SOOT, 0.7),
        ) +
        giver.paint +
        blaze(84, 392, 1.25) +
        ground(398, EARTH),
    ) +
    fineLines(
      giver.lines +
        hairs(wolf.slice(0, 2), 8, 110, [18, 8], [SOOT, HIDE]) +
        hairs(wolf.slice(4), 3, 16, [6, 14], [HIDE, CLAY]) +
        oval(302, 224, 11, 9, OCHRE) +
        dots([[299, 225]], 5, COAL) +
        oval(228, 260, 13, 10, COAL) +
        stroke("M238 278Q264 284 286 270", 5, COAL) +
        strokes(
          [
            [316, 158, 1, 26],
            [360, 162, -4, 24],
          ],
          8,
          HIDE,
        ) +
        eyes
          .flatMap(([x, y]) => [
            oval(x - 12, y, 8, 5, OCHRE),
            oval(x + 12, y, 8, 5, OCHRE),
            dots(
              [
                [x - 12, y],
                [x + 12, y],
              ],
              3,
              COAL,
            ),
          ])
          .join("") +
        dots(
          [
            [130, 290],
            [100, 262],
            [56, 280],
            [150, 330],
          ],
          4,
          STRAW,
        ),
    )
  );
};

export const TECHS = {
  "Hunting Dog": { seed: 226, draw: houndAfterHare },
  Dog: { seed: 227, draw: sittingDog },
  Taming: { seed: 228, draw: meatForTheWolf },
};
