import { ground, stagAt } from "../background.mjs";
import { lined, painted } from "../figures.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
import {
  BLOOD,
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
import { bandsOn, bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";
import { wheel } from "../workshop_parts.mjs";

const toddlersPassed = () => {
  const mother = (x, y, look, size, skin, light, pelt, hair) =>
    inPose("sitting", {
      at: [x, y],
      size,
      look,
      skin,
      light,
      pelt,
      hair,
      arms: [
        [
          [52, -72],
          [98, -70],
        ],
        [
          [46, -38],
          [94, -42],
        ],
      ],
    });
  const child = (x, y, size, skin, light, pelt) =>
    inPose("front", {
      at: [x, y],
      size,
      skin,
      light,
      pelt,
      hair: "short",
      chest: [0, -52],
      head: [0, -106],
      arms: [
        [
          [-46, -74],
          [-74, -104],
        ],
        [
          [46, -74],
          [74, -104],
        ],
      ],
      legs: [
        [
          [-24, 34],
          [-28, 62],
          [-44, 66],
        ],
        [
          [24, 34],
          [28, 62],
          [44, 66],
        ],
      ],
    });
  const mothers = [
    mother(208, 138, -1, 0.72, CLAY, STRAW, COAL, "bun"),
    mother(392, 138, 1, 0.72, BLOOD, RUST, CREAM, "long"),
    mother(76, 322, 1, 1.02, BLOOD, RUST, COAL, "long"),
    mother(524, 322, -1, 1.02, COAL, HIDE, CREAM, "bun"),
  ];
  const children = [
    child(300, 124, 0.52, COAL, HIDE, OCHRE),
    child(212, 306, 0.6, COAL, HIDE, CREAM),
    child(388, 306, 0.6, CLAY, STRAW, BLOOD),
    child(300, 366, 0.56, HIDE, CLAY, CREAM),
  ];
  return (
    spray(300, 210, 310, 200, "#e8b888", 0.7) +
    hand(48, 50, 0.54, -10, BLOOD) +
    hand(552, 50, 0.54, 10, BLOOD) +
    farHerd([
      ["stag", 50, 150, 0.2],
      ["stag", 550, 150, 0.2, -1],
    ]) +
    pigment(painted(mothers) + painted(children) + ground(402, EARTH)) +
    fineLines(
      lined(mothers) +
        lined(children) +
        dots(
          around(26, 300, 226, 112, 48, 0.3, Math.PI * 2 + 0.3).filter(
            ([x]) => Math.abs(x - 300) < 98,
          ),
          5,
          CREAM,
        ),
    )
  );
};

const fourCrafts = () => {
  const wheel = oval(300, 204, 284, 192, COAL);
  const crafter = (x, y, look, skin, light, pelt, hair, arms) =>
    inPose("sitting", { at: [x, y], size: 0.7, look, skin, light, pelt, hair, arms });
  const reach = [
    [
      [48, -68],
      [88, -60],
    ],
    [
      [44, -36],
      [86, -32],
    ],
  ];
  const people = [
    crafter(228, 142, -1, COAL, HIDE, CREAM, "bun", reach),
    crafter(366, 142, 1, RUST, STRAW, CREAM, "short", [
      [
        [60, -82],
        [116, -82],
      ],
      [
        [28, -98],
        [60, -84],
      ],
    ]),
    crafter(238, 328, -1, OCHRE, STRAW, CREAM, "long", reach),
    crafter(362, 328, 1, BLOOD, RUST, COAL, "bun", reach),
  ];
  return (
    spray(300, 200, 330, 210, "#d8b088", 0.5) +
    pigment(
      within(
        wheel,
        patch("M0 0H294V200H0Z", OCHRE, spray(180, 90, 130, 80, STRAW, 0.8)) +
          patch("M306 0H610V200H306Z", SOOT, spray(430, 80, 120, 70, HIDE, 0.8)) +
          patch("M0 210H294V420H0Z", BLOOD, spray(170, 290, 130, 70, RED_OCHRE, 0.9)) +
          patch("M306 210H610V420H306Z", CREAM, spray(430, 400, 160, 60, CLAY, 0.7)),
      ) +
        patch(
          "M118 72H156L150 86C182 98 180 146 156 160H118C94 146 92 98 124 86Z",
          RED_OCHRE,
          spray(122, 110, 26, 30, RUST, 0.95),
        ) +
        limb(
          [
            [96, 172, 16],
            [178, 172, 16],
          ],
          HIDE,
        ) +
        limb(
          [
            [448, 28, 8],
            [482, 56, 12],
            [492, 88, 13],
            [482, 122, 12],
            [448, 148, 8],
          ],
          OCHRE,
        ) +
        limb(
          [
            [400, 86, 6],
            [520, 84, 6],
          ],
          CREAM,
        ) +
        patch("M514 70 546 84 514 98Z", CHALK, "") +
        limbs(
          [
            [
              [96, 236, 13],
              [100, 372, 14],
            ],
            [
              [172, 236, 13],
              [170, 376, 14],
            ],
            [
              [84, 244, 13],
              [184, 244, 13],
            ],
          ],
          SOOT,
        ) +
        patch("M112 256H160V348H112Z", CHALK, "") +
        patch(
          "M420 316H492C490 344 480 362 456 362S422 344 420 316Z",
          HIDE,
          spray(440, 326, 20, 20, CLAY, 0.9),
        ) +
        limb(
          [
            [436, 270, 11],
            [456, 318, 13],
          ],
          SOOT,
        ) +
        limb(
          [
            [526, 360, 7],
            [528, 270, 6],
          ],
          HIDE,
        ) +
        [
          [512, 300, -40],
          [544, 292, 40],
          [512, 330, -40],
          [544, 322, 40],
          [528, 262, 0],
        ]
          .map(([x, y, turn]) => placed(x, y, 1, turn, oval(0, 0, 8, 17, SOOT)))
          .join("") +
        painted(people),
    ) +
    fineLines(
      lined(people) +
        stroke("M108 126 122 112 136 126 150 112 164 126", 6, CREAM) +
        stroke("M448 28 420 86 448 148", 4, CREAM) +
        stroke("M114 274H158M114 292H158M114 310H158M114 328H158", 6, BLOOD) +
        dots(
          [
            [52, 40],
            [548, 40],
            [52, 370],
            [548, 370],
          ],
          9,
          BLOOD,
        ) +
        dots(around(5, 456, 312, 24, 6), 4, COAL),
    )
  );
};

const joinedAtShoulder = () => {
  const woman = inPose("front", {
    at: [204, 262],
    size: 0.98,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "long",
    skirt: 0.95,
    arms: [
      [
        [-58, -50],
        [-70, 4],
      ],
      [
        [56, -46],
        [92, -14],
      ],
    ],
  });
  const man = inPose("front", {
    at: [394, 262],
    size: 0.98,
    skin: COAL,
    light: HIDE,
    pelt: RED_OCHRE,
    hair: "short",
    arms: [
      [
        [-56, -46],
        [-94, -14],
      ],
      [
        [56, -60],
        [92, -84],
      ],
    ],
  });
  return (
    farHerd([["stag", 60, 80, 0.24]], CLAY, 0.6) +
    pigment(
      patch(
        "M298-10H610V420H298C310 340 290 260 304 180 292 100 308 60 298-10Z",
        OCHRE,
        spray(420, 170, 150, 170, STRAW, 0.95) + spray(600, 300, 90, 200, HIDE, 0.6),
      ) +
        patch("M-10 384C100 376 200 384 300 380V420H-10Z", SOOT, "") +
        patch("M300 380C400 376 500 384 610 380V420H300Z", HIDE, "") +
        limb(
          [
            [92, 262, 12],
            [104, 216, 11],
            [140, 206, 12],
            [170, 220, 11],
            [182, 262, 12],
          ],
          OCHRE,
        ) +
        [
          [104, 254],
          [124, 246],
          [146, 246],
          [166, 254],
          [134, 236],
        ]
          .map(([x, y]) => oval(x, y, 14, 13, RED_OCHRE))
          .join("") +
        patch(
          "M80 258H192C190 300 176 326 160 332H112C96 326 82 300 80 258Z",
          CLAY,
          spray(108, 276, 34, 26, STRAW, 0.9) + spray(166, 326, 50, 24, HIDE, 0.9),
        ) +
        limb(
          [
            [490, 90, 14],
            [484, 240, 14],
            [488, 396, 14],
          ],
          HIDE,
        ) +
        patch("M491 14 516 64 491 98 466 64Z", COAL, spray(482, 54, 16, 24, CLAY, 0.9)) +
        woman.paint +
        man.paint +
        bulk(
          [
            [
              [46, 330, 32],
              [46, 360, 42],
              [48, 384, 28],
            ],
          ],
          CREAM,
          { light: CHALK, shade: CLAY },
        ) +
        shaded(oval(46, 306, 18, 19, HIDE), "") +
        placed(548, 330, 0.36, 0, stagAt(0, 0, 1, BLOOD, -1)),
    ) +
    fineLines(
      woman.lines +
        man.lines +
        stroke("M84 278Q136 292 188 278M90 302Q136 316 182 302", 6, BLOOD) +
        stroke("M30 346 62 354M28 364 64 372", 5, BLOOD) +
        dots(
          [
            [41, 304],
            [52, 304],
          ],
          3,
          COAL,
        ) +
        bandsOn(
          [
            [486, 130, 0, 9],
            [485, 146, 0, 9],
          ],
          6,
          CREAM,
        ) +
        shaded(oval(44, 200, 17, 17, CREAM), oval(52, 194, 15, 15, SOOT)) +
        dots(
          [
            [90, 130],
            [36, 250],
            [120, 60],
            [70, 150],
            [250, 50],
            [30, 130],
          ],
          4,
          CREAM,
        ) +
        dots(around(10, 556, 60, 26, 26), 5, BLOOD) +
        oval(556, 60, 15, 15, RED_OCHRE),
    )
  );
};

export const TECHS = {
  "Collective Raising": { seed: 259, draw: toddlersPassed },
  "Different Skills": { seed: 260, draw: fourCrafts },
  "Gender Division": { seed: 261, draw: joinedAtShoulder },
};
