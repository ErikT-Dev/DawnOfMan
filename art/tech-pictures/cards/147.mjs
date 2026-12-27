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
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { farHerd, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const priestWithSunStaff = () => {
  const skin = COAL;
  const priest = face({ at: [430, 146], size: 1.1, look: -1, skin, light: HIDE, hair: "short" });
  const raised = (x, y, turn, colour) =>
    placed(
      x,
      y,
      0.62,
      turn,
      limb(
        [
          [0, 90, 30],
          [0, 30, 26],
          [0, 0, 24],
        ],
        colour,
      ) +
        limbs(
          [
            [
              [-8, -4, 9],
              [-17, -32, 7],
            ],
            [
              [-1, -6, 9],
              [-4, -40, 7],
            ],
            [
              [7, -5, 9],
              [9, -37, 7],
            ],
            [
              [10, 4, 9],
              [28, -14, 7],
            ],
          ],
          colour,
        ),
    );
  const hands = [
    [26, 344, -8, COAL],
    [78, 326, 6, RED_OCHRE],
    [128, 346, -4, CLAY],
    [180, 324, 8, COAL],
    [232, 344, -6, RED_OCHRE],
    [290, 326, 4, COAL],
    [558, 330, -8, RED_OCHRE],
    [592, 348, 6, COAL],
  ];
  const heads = [
    [52, 396, SOOT],
    [104, 400, COAL],
    [156, 398, HIDE],
    [208, 400, COAL],
    [262, 398, SOOT],
    [570, 402, HIDE],
  ];
  return (
    spray(250, 110, 240, 170, "#f0dcae", 0.9) +
    hand(556, 52, 0.5, 10, BLOOD) +
    farHerd([
      ["stag", 56, 76, 0.26],
      ["bison", 60, 180, 0.5],
    ]) +
    pigment(
      patch("M-10 372C150 362 440 364 610 374V420H-10Z", HIDE) +
        patch(
          "M326 356H528L540 420H314Z",
          "#8d8073",
          spray(380, 362, 80, 20, CHALK, 1) + spray(500, 410, 90, 30, COAL, 0.7),
        ) +
        limb(
          [
            [238, 390, 13],
            [242, 130, 13],
          ],
          HIDE,
        ) +
        shaded(oval(242, 96, 58, 56, RED_OCHRE), spray(224, 76, 50, 44, RUST, 1)) +
        shaded(oval(242, 96, 33, 32, BRIGHT), spray(234, 86, 26, 24, CHALK, 1)) +
        limbs(
          around(12, 242, 96, 70, 68).map(([x, y], k) => [
            [x, y, 13],
            [
              242 + (x - 242) * (k % 2 === 0 ? 1.42 : 1.26),
              96 + (y - 96) * (k % 2 === 0 ? 1.42 : 1.26),
              6,
            ],
          ]),
          RED_OCHRE,
        ) +
        limb(
          [
            [448, 206, 40],
            [500, 180, 30],
            [524, 120, 20],
          ],
          BLOOD,
        ) +
        limb(
          [
            [524, 126, 18],
            [528, 98, 18],
          ],
          skin,
        ) +
        patch(
          "M396 188C420 172 446 172 466 188 498 240 512 310 516 366H342C350 300 368 230 396 188Z",
          BLOOD,
          spray(400, 240, 50, 80, RUST, 1) + spray(490, 340, 60, 70, SOOT, 0.9),
        ) +
        patch("M416 186H442L456 366H404Z", STRAW, spray(420, 260, 14, 80, CHALK, 1)) +
        limb(
          [
            [404, 206, 40],
            [340, 222, 32],
            [272, 208, 24],
          ],
          BLOOD,
        ) +
        limb(
          [
            [270, 208, 20],
            [240, 206, 21],
          ],
          skin,
        ) +
        priest.paint +
        patch(
          "M394 126C392 70 412 28 432 2 454 28 472 70 468 126 446 114 416 114 394 126Z",
          CREAM,
          spray(420, 60, 24, 50, CHALK, 1) + spray(462, 90, 20, 50, CLAY, 0.7),
        ) +
        hands.map((one) => raised(...one)).join("") +
        heads.map(([x, y, colour]) => oval(x, y, 22, 24, colour)).join(""),
    ) +
    fineLines(
      within(patch("M-10 118H610V420H-10Z", COAL), priest.lines) +
        stroke("M400 108Q432 96 464 108M404 86Q432 74 460 86", 7, BLOOD) +
        dots(around(10, 242, 96, 46, 44), 4.6, CREAM) +
        dots(
          [
            [430, 208],
            [430, 236],
            [430, 264],
            [430, 292],
            [431, 320],
            [431, 346],
          ],
          6,
          BLOOD,
        ) +
        strokes(
          [
            [290, 194, 2, 30],
            [302, 194, 3, 32],
          ],
          5,
          OCHRE,
        ) +
        stroke("M356 348 372 336 388 348 402 338M460 340 476 350 492 338 508 350", 5, OCHRE),
    )
  );
};

const kingBeforeIdol = () => {
  const king = inPose("kneeling", {
    at: [478, 306],
    size: 0.92,
    look: -1,
    skin: RED_OCHRE,
    light: STRAW,
    shade: BLOOD,
    pelt: CREAM,
    hair: "short",
    chest: [26, -72],
    head: [58, -128],
    arms: [
      [
        [62, -34],
        [88, -62],
      ],
      [
        [68, -28],
        [94, -56],
      ],
    ],
  });
  const stone = "#8d8073";
  return (
    spray(190, 190, 260, 220, "#c98a2e", 0.6) +
    hand(560, 48, 0.5, 10, OCHRE) +
    farHerd([["stag", 470, 68, 0.26, -1]], CLAY, 0.6) +
    pigment(
      patch("M-10 374C150 364 440 366 610 376V420H-10Z", HIDE) +
        limbs(
          [-54, -27, 0, 27, 54].map((dx) => [
            [180 + dx, 76, 26],
            [180 + dx * 1.9, 6, 34],
          ]),
          BLOOD,
        ) +
        limbs(
          [
            [
              [166, 72, 14],
              [160, 4, 16],
            ],
            [
              [194, 72, 14],
              [200, 4, 16],
            ],
          ],
          CREAM,
        ) +
        patch(
          "M36 386C28 330 34 286 70 264 60 244 74 226 90 224H270C286 226 300 244 290 264 326 286 332 330 324 386Z",
          stone,
          spray(110, 270, 90, 60, CHALK, 1) + spray(270, 370, 110, 60, SOOT, 0.9),
        ) +
        limbs(
          [
            [
              [52, 120, 38],
              [48, 156, 24],
            ],
            [
              [308, 120, 38],
              [312, 156, 24],
            ],
          ],
          stone,
        ) +
        patch(
          "M66 72C120 54 240 54 294 72 304 120 302 190 278 236 236 252 124 252 82 236 58 190 56 120 66 72Z",
          stone,
          spray(130, 90, 100, 60, CHALK, 1) + spray(270, 230, 90, 60, SOOT, 0.9),
        ) +
        oval(126, 122, 31, 21, COAL) +
        oval(234, 122, 31, 21, COAL) +
        shaded(oval(126, 124, 19, 14, RED_OCHRE), spray(126, 124, 15, 12, STRAW, 1)) +
        shaded(oval(234, 124, 19, 14, RED_OCHRE), spray(234, 124, 15, 12, STRAW, 1)) +
        patch("M170 108H190L206 164H154Z", "#6d6157", spray(172, 140, 14, 26, CHALK, 0.9)) +
        patch("M96 178H264C266 210 250 234 236 236H124C110 234 94 210 96 178Z", COAL) +
        blaze(150, 238, 0.42) +
        blaze(210, 238, 0.42) +
        blaze(180, 238, 0.54) +
        patch(
          "M98 176 112 202 126 178 140 202 154 178 168 202 180 178 194 202 208 178 222 202 236 178 250 202 262 176Z",
          CREAM,
        ) +
        limbs(
          [
            [
              [70, 290, 40],
              [92, 340, 34],
              [166, 350, 27],
            ],
            [
              [290, 290, 40],
              [268, 340, 34],
              [194, 350, 27],
            ],
          ],
          "#a3968a",
        ) +
        king.paint +
        patch(
          "M398 156 400 128 414 142 426 120 438 142 452 130 452 160Z",
          BRIGHT,
          spray(416, 136, 22, 18, CHALK, 1),
        ) +
        [
          [352, 380],
          [376, 384],
          [364, 362],
          [396, 388],
        ]
          .map(([x, y]) => shaded(oval(x, y, 16, 13, BRIGHT), spray(x - 4, y - 5, 13, 9, CHALK, 1)))
          .join(""),
    ) +
    fineLines(
      king.lines +
        dots(
          [
            [88, 86],
            [116, 80],
            [148, 77],
            [212, 77],
            [244, 80],
            [272, 86],
          ],
          5,
          BLOOD,
        ) +
        stroke("M76 170 90 160 76 150M284 170 270 160 284 150", 5, BLOOD) +
        stroke(
          "M100 312 116 298 132 312 148 298 164 312 180 298 196 312 212 298 228 312 244 298 260 312",
          6,
          BLOOD,
        ) +
        strokes(
          [
            [344, 160, 22, -6],
            [340, 184, 24, 2],
            [344, 208, 22, 10],
          ],
          6,
          OCHRE,
        ) +
        dots(
          [
            [440, 398],
            [500, 394],
            [560, 398],
            [30, 400],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const ledToTheTop = () => {
  const tiers = [
    [24, 352, 576],
    [68, 300, 532],
    [112, 248, 488],
    [154, 196, 446],
    [194, 146, 406],
  ];
  const drummer = (x, look) =>
    inPose("standing", {
      at: [x, 334],
      size: 0.4,
      look,
      skin: COAL,
      light: HIDE,
      pelt: OCHRE,
      hair: "short",
      arms: [
        [
          [24, -50],
          [54, -66],
        ],
        [
          [30, -40],
          [60, -40],
        ],
      ],
    });
  const drummers = [drummer(34, 1), drummer(566, -1)];
  const guard = (x, y, look) =>
    inPose("standing", {
      at: [x, y],
      size: 0.42,
      look,
      skin: COAL,
      light: HIDE,
      pelt: BLOOD,
      hair: "long",
      arms: [
        [
          [14, -40],
          [30, -34],
        ],
        [
          [26, -50],
          [50, -46],
        ],
      ],
    });
  const guards = [guard(262, 236, 1), guard(338, 236, -1)];
  const victim = inPose("front", {
    at: [300, 210],
    size: 0.44,
    skin: CREAM,
    light: CHALK,
    shade: CLAY,
    pelt: CREAM,
    hair: "short",
    hairColour: COAL,
    mark: BLOOD,
    eye: CHALK,
    arms: [
      [
        [-30, -46],
        [-10, -20],
      ],
      [
        [30, -46],
        [10, -20],
      ],
    ],
  });
  return (
    spray(300, 120, 300, 180, "#c98a2e", 0.8) +
    hand(44, 48, 0.5, -10, OCHRE) +
    farHerd([["stag", 90, 130, 0.24]], CLAY, 0.6) +
    softly(
      [
        [
          [338, 30, 12],
          [370, 14, 18],
          [420, 20, 14],
        ],
      ],
      CREAM,
      4,
    ) +
    pigment(
      limbs(
        around(12, 508, 76, 56, 54).map(([x, y]) => [
          [x, y, 11],
          [508 + (x - 508) * 1.4, 76 + (y - 76) * 1.4, 5],
        ]),
        BRIGHT,
      ) +
        shaded(oval(508, 76, 45, 43, COAL)) +
        patch("M-10 392H610V420H-10Z", SOOT) +
        tiers
          .map(([x, y, end], k) =>
            patch(
              `M${x} ${y}H${end}V${y + 60}H${x}Z`,
              k % 2 === 0 ? BONE : OCHRE,
              spray(x + 60, y + 6, 120, 24, CHALK, 1) + spray(end - 30, y + 50, 120, 30, HIDE, 0.8),
            ),
          )
          .join("") +
        patch("M262 146H338L368 414H232Z", HIDE, spray(290, 200, 40, 100, CLAY, 1)) +
        patch("M232 74H368V148H232Z", COAL, spray(300, 130, 50, 40, RED_OCHRE, 1)) +
        limbs(
          [
            [
              [238, 76, 20],
              [238, 142, 20],
            ],
            [
              [362, 76, 20],
              [362, 142, 20],
            ],
          ],
          CREAM,
        ) +
        patch("M212 78 236 40H364L388 78Z", BLOOD, spray(270, 50, 50, 20, RUST, 1)) +
        limb(
          [
            [262, 140, 13],
            [338, 140, 13],
          ],
          STRAW,
        ) +
        painted(guards) +
        victim.paint +
        painted(drummers) +
        [
          [78, 1],
          [522, -1],
        ]
          .map(
            ([x]) =>
              patch(
                `M${x - 25} 340H${x + 25}L${x + 19} 398H${x - 19}Z`,
                BLOOD,
                spray(x - 8, 356, 18, 30, RUST, 1),
              ) + oval(x, 340, 25, 9, CREAM),
          )
          .join(""),
    ) +
    fineLines(
      lined(guards) +
        victim.lines +
        lined(drummers) +
        strokes(
          [
            [250, 290, 100, 0],
            [247, 314, 106, 0],
            [244, 338, 112, 0],
            [241, 362, 118, 0],
            [238, 386, 124, 0],
            [260, 166, 18, 0],
            [322, 166, 18, 0],
          ],
          6,
          SOOT,
        ) +
        dots(
          [
            [260, 60],
            [286, 58],
            [312, 58],
            [338, 60],
          ],
          5,
          OCHRE,
        ) +
        dots(
          [
            [140, 326],
            [190, 326],
            [410, 326],
            [460, 326],
            [150, 272],
            [200, 272],
            [400, 272],
            [450, 272],
            [190, 222],
            [410, 222],
          ],
          5,
          SOOT,
        ),
    )
  );
};

export const TECHS = {
  "Religious Leader": { seed: 438, draw: priestWithSunStaff },
  "Religious Power": { seed: 439, draw: kingBeforeIdol },
  "Human Sacrifice": { seed: 440, draw: ledToTheTop },
};
