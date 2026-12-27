import { ground } from "../background.mjs";
import { grazer, woolly } from "../flock.mjs";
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
import { bandsOn, bulk, farHerd, hairs, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const rearingStallion = () => {
  const horse = [
    [
      [186, 262, 118],
      [246, 212, 116],
      [318, 160, 112],
    ],
    [
      [318, 154, 96],
      [360, 100, 72],
      [392, 60, 54],
    ],
    [
      [388, 58, 54],
      [432, 84, 40],
      [464, 108, 30],
    ],
    [
      [190, 280, 96],
      [244, 312, 42],
      [222, 356, 24],
      [234, 392, 20],
      [252, 396, 16],
    ],
    [
      [344, 186, 52],
      [420, 180, 30],
      [436, 232, 19],
      [420, 254, 15],
    ],
  ];
  const far = [
    [
      [160, 280, 76],
      [176, 330, 36],
      [142, 364, 22],
      [152, 394, 18],
    ],
    [
      [336, 158, 46],
      [412, 128, 26],
      [452, 160, 17],
      [444, 184, 14],
    ],
  ];
  const mane = [
    [
      [404, 24, 18],
      [356, 40, 40],
      [316, 92, 40],
      [286, 142, 20],
    ],
  ];
  return (
    spray(290, 210, 280, 200, "#d8b088", 0.6) +
    hand(48, 50, 0.56, -10, BLOOD) +
    farHerd([["stag", 130, 70, 0.26]]) +
    pigment(
      limbs(far, HIDE) +
        bulk(
          [
            [
              [140, 244, 34],
              [78, 230, 40],
              [44, 296, 34],
              [30, 360, 8],
            ],
          ],
          COAL,
          { light: HIDE },
        ) +
        bulk(mane, COAL, { light: HIDE }) +
        limb(
          [
            [386, 38, 20],
            [392, 6, 6],
          ],
          RED_OCHRE,
        ) +
        bulk(horse, RED_OCHRE, { light: RUST, shade: SOOT }) +
        limb(
          [
            [402, 40, 22],
            [414, 8, 6],
          ],
          BLOOD,
        ) +
        limbs(
          [
            [
              [224, 354, 25],
              [234, 390, 21],
              [252, 396, 17],
            ],
            [
              [437, 230, 20],
              [420, 254, 16],
            ],
          ],
          COAL,
        ) +
        limb(
          [
            [396, 26, 15],
            [420, 48, 13],
            [430, 62, 6],
          ],
          COAL,
        ) +
        ground(402, EARTH) +
        [
          [92, 378],
          [120, 352],
          [296, 376],
          [320, 346],
          [276, 350],
          [344, 384],
        ]
          .map(([x, y]) => oval(x, y, 12, 9, EARTH))
          .join("") +
        [
          [470, 356, 0.5],
          [530, 344, 0.44],
          [566, 366, 0.4],
        ]
          .map(([x, y, size]) =>
            placed(
              x,
              y,
              size,
              0,
              limbs(
                [
                  [
                    [-44, 0, 34],
                    [30, -6, 36],
                  ],
                  [
                    [28, -10, 26],
                    [58, -46, 18],
                    [84, -34, 11],
                  ],
                  [
                    [-46, 8, 16],
                    [-78, 46, 7],
                  ],
                  [
                    [-36, 8, 16],
                    [-10, 48, 7],
                  ],
                  [
                    [30, 8, 14],
                    [64, 40, 7],
                  ],
                  [
                    [24, 8, 14],
                    [2, 44, 7],
                  ],
                  [
                    [-58, -6, 9],
                    [-92, 2, 6],
                  ],
                ],
                HIDE,
              ),
            ),
          )
          .join(""),
    ) +
    fineLines(
      hairs(horse.slice(0, 2), 7, 60, [-9, 10], [SOOT, OCHRE]) +
        oval(414, 70, 8, 7, CREAM) +
        dots([[416, 70]], 4.6, COAL) +
        dots([[468, 104]], 4, COAL) +
        stroke("M446 124Q458 122 466 116", 4, COAL) +
        bandsOn([[210, 210, -0.6, 0.1]], 1, CREAM) +
        stroke("M250 176 290 254M270 164 310 240M290 152 330 226", 6, CREAM) +
        stroke("M340 40 366 62M318 72 346 92M300 104 326 122", 4, CLAY) +
        dots(
          [
            [500, 60],
            [524, 52],
            [548, 60],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const flockBetweenHills = () => {
  const herder = inPose("standing", {
    at: [98, 268],
    size: 1.16,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    arms: [
      [
        [40, -40],
        [62, -70],
      ],
      [
        [34, -30],
        [62, -46],
      ],
    ],
  });
  const flock = Array.from({ length: 9 }, (unused, row) => {
    const near = row / 8;
    return Array.from({ length: row < 3 ? 2 : 3 }, (none, k) => [
      330 + near * 60 + (k - (row < 3 ? 0.5 : 1)) * (24 + near * 96) + (row % 2) * near * 40,
      150 + near ** 1.5 * 214,
      0.2 + near * 0.5,
      (row * 2 + k) % 5,
    ]);
  }).flat();
  const coats = [
    [CREAM, {}],
    [CREAM, {}],
    [HIDE, { light: CLAY, shade: SOOT, curl: SOOT }],
    [CREAM, {}],
    [COAL, { light: HIDE, shade: COAL, curl: CLAY }],
  ];
  const tent = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      patch("M0-46 34 24H-34Z", CREAM, spray(14, 10, 26, 30, CLAY, 0.8)) +
        fill("M0-14 10 24H-10Z", COAL) +
        strokes(
          [
            [0, -44, -8, -16],
            [0, -44, 8, -16],
          ],
          4,
          CREAM,
        ),
    );
  return (
    spray(330, 80, 280, 120, "#f0c080", 0.8) +
    pigment(
      shaded(oval(330, 112, 42, 40, CREAM), spray(330, 90, 40, 30, CHALK, 1)) +
        patch(
          "M-10 90C80 60 220 90 320 150 270 240 220 330 200 420H-10Z",
          BLOOD,
          spray(120, 90, 200, 50, RUST, 0.8) + spray(80, 400, 200, 110, SOOT, 0.8),
        ) +
        patch(
          "M340 150C420 80 520 60 610 80V420C520 300 420 220 340 150Z",
          SOOT,
          spray(520, 90, 160, 40, HIDE, 0.9),
        ) +
        patch(
          "M320 148 344 148C430 220 540 310 610 410V420H190C220 330 270 240 320 148Z",
          BRIGHT,
          spray(400, 300, 170, 130, STRAW, 0.7),
        ) +
        flock
          .map(([x, y, size, kind]) => woolly(x, y, size, kind % 2 === 0 ? 1 : -1, ...coats[kind]))
          .join("") +
        tent(466, 104, 0.8) +
        tent(540, 110, 1.05) +
        limb(
          [
            [166, 420, 11],
            [168, 240, 11],
            [172, 150, 11],
            [190, 130, 10],
            [206, 146, 9],
          ],
          OCHRE,
        ) +
        herder.paint,
    ) +
    fineLines(
      herder.lines +
        farHerd([
          ["stag", 250, 60, 0.24],
          ["stag", 210, 66, 0.18],
        ]) +
        strokes(
          [
            [40, 120, 2, -14],
            [220, 150, 2, -14],
            [232, 200, 2, -14],
            [30, 220, 2, -14],
            [200, 280, 2, -14],
            [20, 330, 2, -14],
            [560, 220, 2, -14],
            [580, 300, 2, -14],
            [520, 200, 2, -14],
          ],
          4,
          OCHRE,
        ) +
        hand(44, 50, 0.5, -10, BLOOD),
    )
  );
};

const penOfBeasts = () => {
  const post = ([x, y], k) =>
    limb(
      [
        [x, y + 30, 24],
        [x + (k % 3) - 1, y - 28, 19],
      ],
      k % 2 === 0 ? CLAY : STRAW,
    );
  const back = around(13, 300, 196, 254, 130, Math.PI * 1.02, Math.PI * 2.05);
  const front = around(14, 300, 214, 262, 146, Math.PI * 0.02, Math.PI).filter(
    ([x]) => Math.abs(x - 300) > 64,
  );
  const keeper = inPose("front", {
    at: [300, 338],
    size: 0.5,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "short",
    arms: [
      [
        [-54, -62],
        [-104, -50],
      ],
      [
        [54, -62],
        [104, -50],
      ],
    ],
  });
  return (
    spray(300, 210, 330, 220, "#a8683c", 0.7) +
    hand(44, 46, 0.52, -10, OCHRE) +
    farHerd([["stag", 548, 48, 0.24, -1]], CLAY, 0.6) +
    pigment(
      patch(
        "M46 214C50 96 180 66 300 66S550 96 554 214 430 360 300 360 50 330 46 214Z",
        BRIGHT,
        spray(300, 170, 230, 110, STRAW, 0.9) + spray(300, 370, 250, 60, HIDE, 0.8),
      ) +
        limb(
          [...around(12, 300, 200, 256, 134, Math.PI, Math.PI * 2), [556, 200]].map(([x, y]) => [
            x,
            y,
            10,
          ]),
          HIDE,
        ) +
        back.map(post).join("") +
        grazer(214, 148, 0.92, 1, BLOOD, { light: RUST }) +
        woolly(394, 154, 0.8, -1, CREAM) +
        grazer(148, 246, 0.72, 1, COAL, { light: HIDE, far: SOOT }) +
        woolly(286, 222, 0.66, 1, CREAM) +
        grazer(436, 254, 0.96, -1, CREAM, {
          light: CHALK,
          shade: CLAY,
          far: CLAY,
          horns: HIDE,
          spot: RED_OCHRE,
        }) +
        patch("M330 88H420L408 112H342Z", HIDE, spray(360, 92, 40, 14, CLAY, 0.8)) +
        limb(
          around(5, 300, 218, 262, 146, Math.PI * 0.62, Math.PI * 1.02).map(([x, y]) => [x, y, 15]),
          CLAY,
        ) +
        limb(
          around(5, 300, 218, 262, 146, Math.PI * 0.02, Math.PI * 0.4).map(([x, y]) => [x, y, 15]),
          CLAY,
        ) +
        front.map(post).join("") +
        keeper.paint,
    ) +
    fineLines(
      keeper.lines +
        stroke("M344 90H408", 5, CREAM) +
        strokes(
          [
            [110, 180, 22, -5],
            [330, 200, 24, 4],
            [220, 300, 24, -4],
            [500, 180, 18, 6],
            [360, 310, 24, 4],
            [300, 110, 20, -4],
            [140, 310, 20, 5],
          ],
          4,
          HIDE,
        ),
    )
  );
};

export const TECHS = {
  Horse: { seed: 277, draw: rearingStallion },
  Pastoralism: { seed: 278, draw: flockBetweenHills },
  "Animal Husbandry": { seed: 279, draw: penOfBeasts },
};
