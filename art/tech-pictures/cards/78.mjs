import { ground } from "../background.mjs";
import { hide } from "../camp_parts.mjs";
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
import { bulk, farHerd, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const whiteVeins = () => {
  const miner = inPose("standing", {
    at: [282, 316],
    size: 0.86,
    skin: RUST,
    light: STRAW,
    pelt: RED_OCHRE,
    hair: "bun",
    turn: -26,
    arms: [
      [
        [-20, -128],
        [6, -182],
      ],
      [
        [52, -112],
        [66, -168],
      ],
    ],
  });
  const veins = [
    [
      [300, -10, 50],
      [308, 60, 44],
      [300, 120, 34],
      [308, 172, 14],
    ],
    [
      [304, 50, 38],
      [230, 78, 34],
      [160, 66, 30],
      [104, 110, 24],
      [72, 172, 9],
    ],
    [
      [230, 78, 26],
      [214, 128, 20],
      [222, 182, 8],
    ],
    [
      [160, 66, 24],
      [120, 26, 14],
      [70, 18, 8],
    ],
    [
      [306, 66, 38],
      [380, 92, 34],
      [448, 70, 30],
      [502, 112, 24],
      [536, 180, 9],
    ],
    [
      [380, 92, 26],
      [400, 140, 20],
      [396, 192, 8],
    ],
    [
      [448, 70, 24],
      [486, 28, 14],
      [540, 22, 8],
    ],
  ];
  const pail = (x) =>
    patch(
      `M${x - 40} 330H${x + 40}L${x + 28} 396H${x - 28}Z`,
      CLAY,
      spray(x - 16, 346, 26, 30, STRAW, 0.8) + spray(x + 20, 390, 40, 30, SOOT, 0.8),
    ) +
    [
      [-24, 324],
      [0, 314],
      [24, 324],
      [-10, 330],
      [12, 330],
    ]
      .map(([dx, y]) =>
        shaded(oval(x + dx, y, 17, 14, CHALK), spray(x + dx + 5, y + 9, 14, 9, CLAY, 0.7)),
      )
      .join("");
  return (
    spray(300, 200, 330, 230, "#8a5a38", 0.6) +
    pigment(
      patch(
        "M20 412C10 260 30 110 110 40 170-20 430-20 490 40 570 110 590 260 580 412Z",
        COAL,
        spray(290, 340, 190, 130, HIDE, 0.95) + spray(300, 400, 280, 40, EARTH, 0.9),
      ) +
        bulk(veins, CREAM, { light: CHALK, shade: BONE }) +
        limb(
          [
            [270, 176, 13],
            [262, 150, 13],
            [300, 126, 12],
          ],
          SOOT,
        ) +
        limb(
          [
            [352, 212, 12],
            [330, 140, 12],
          ],
          OCHRE,
        ) +
        patch("M292 118 368 100 376 132 300 150Z", "#8d8073", spray(320, 112, 40, 16, CHALK, 0.8)) +
        miner.paint +
        pail(120) +
        pail(478) +
        ground(402, EARTH),
    ) +
    fineLines(
      miner.lines +
        within(
          limbs(veins, COAL),
          strokes(
            Array.from({ length: 34 }, (unused, k) => [(k * 97) % 560, (k * 41) % 190, 16, 10]),
            4,
            "#8d8073",
          ),
        ) +
        strokes(
          [
            [244, 128, -26, -10],
            [246, 152, -30, 2],
            [254, 174, -24, 14],
            [268, 112, -14, -20],
          ],
          7,
          STRAW,
        ) +
        dots(
          [
            [200, 210],
            [186, 160],
            [232, 206],
            [168, 230],
          ],
          5,
          CHALK,
        ) +
        stroke("M84 356H156M442 356H514", 6, SOOT) +
        dots(
          [
            [60, 390],
            [200, 388],
            [410, 390],
            [540, 380],
          ],
          6,
          CREAM,
        ),
    )
  );
};

const panningInTheStream = () => {
  const man = inPose("kneeling", {
    at: [180, 260],
    size: 0.96,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "bun",
    turn: 14,
    chest: [26, -70],
    head: [58, -124],
    arms: [
      [
        [70, -20],
        [122, 20],
      ],
      [
        [58, -10],
        [104, 36],
      ],
    ],
  });
  const seam = [
    [
      [-20, 74, 44],
      [70, 40, 54],
      [160, 66, 44],
      [260, 92, 52],
      [360, 52, 56],
      [450, 44, 42],
      [530, 78, 54],
      [620, 62, 44],
    ],
  ];
  const grain = [
    [330, 292],
    [352, 304],
    [376, 294],
    [400, 306],
    [424, 292],
    [364, 286],
    [440, 302],
    [396, 288],
  ];
  return (
    spray(320, 220, 320, 150, "#c2662f", 0.7) +
    hand(44, 160, 0.52, -10, OCHRE) +
    farHerd(
      [
        ["stag", 480, 170, 0.28, -1],
        ["stag", 536, 184, 0.2, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        "M-10-10H610V122C520 134 440 108 350 122S160 136 90 116 20 122-10 128Z",
        SOOT,
        spray(300, 130, 320, 40, COAL, 0.8),
      ) +
        bulk(seam, BRIGHT, { light: STRAW, shade: HIDE }) +
        patch(
          "M-10 336C100 322 200 344 320 330S520 338 610 326V420H-10Z",
          BONE,
          spray(300, 336, 320, 20, CHALK, 0.8) + spray(300, 414, 330, 30, CLAY, 0.85),
        ) +
        man.paint +
        patch(
          "M288 290C300 350 340 372 386 372S472 350 484 290Z",
          HIDE,
          spray(340, 330, 50, 40, CLAY, 0.9) + spray(400, 380, 90, 30, COAL, 0.8),
        ) +
        shaded(oval(386, 292, 100, 24, CLAY), "") +
        oval(386, 296, 84, 17, COAL) +
        patch(
          "M506 296H588L576 372H518Z",
          RED_OCHRE,
          spray(526, 320, 26, 30, RUST, 0.9) + spray(570, 370, 40, 30, SOOT, 0.8),
        ) +
        [
          [524, 288],
          [548, 280],
          [572, 288],
          [536, 294],
          [562, 294],
        ]
          .map(([x, y]) =>
            shaded(oval(x, y, 17, 14, BRIGHT), spray(x - 5, y - 6, 12, 9, CHALK, 0.8)),
          )
          .join(""),
    ) +
    fineLines(
      man.lines +
        dots(grain, 8, BRIGHT) +
        within(
          limbs(seam, COAL),
          strokes(
            Array.from({ length: 26 }, (unused, k) => [k * 24, 30 + ((k * 37) % 70), 18, 3]),
            5,
            CHALK,
          ),
        ) +
        ripples(
          [
            [20, 362, 4],
            [150, 380, 5],
            [40, 396, 4],
            [320, 392, 6],
            [510, 388, 3],
          ],
          6,
          HIDE,
        ) +
        stroke("M310 336C340 352 430 352 462 336", 6, CREAM) +
        stroke("M518 340H576", 6, CREAM) +
        stroke("M494 250C508 262 508 278 500 290M282 262C270 270 268 280 272 288", 6, CREAM),
    )
  );
};

const spreadOfTreasures = () => {
  const skin = (colour) => hide(166, 200, 1.42, -8, colour);
  const spots = [
    [90, 90],
    [140, 100],
    [196, 86],
    [246, 82],
    [112, 142],
    [166, 144],
    [218, 134],
    [102, 192],
    [152, 196],
    [206, 188],
    [118, 244],
    [172, 246],
    [226, 238],
    [82, 292],
    [134, 296],
    [190, 300],
    [244, 288],
    [288, 304],
  ];
  const barbs = Array.from({ length: 17 }, (unused, k) => {
    const y = 250 - k * 13;
    const x = 372 + k * 8.6;
    const long = 34 + Math.sin(((k + 2) / 19) * Math.PI) * 42;
    return [
      [
        [x, y, 15],
        [x - long * 0.8, y - 6, 17],
        [x - long * 1.12, y + 20, 10],
      ],
      [
        [x, y, 15],
        [x + long * 0.8, y + 16, 17],
        [x + long, y + 42, 10],
      ],
    ];
  }).flat();
  const amber = [
    [412, 336, 46, 36],
    [502, 342, 50, 40],
    [536, 266, 40, 34],
  ];
  return (
    spray(170, 200, 230, 220, "#f8e4a8", 0.6) +
    pigment(
      patch(
        "M330 24C420 10 540 12 594 28 604 140 602 280 590 394 500 406 400 402 326 392 316 280 318 140 330 24Z",
        SOOT,
        spray(460, 200, 130, 170, EARTH, 0.95),
      ) +
        shaded(
          skin(CLAY),
          spray(150, 130, 130, 110, STRAW, 0.85) + spray(180, 380, 170, 60, HIDE, 0.9),
        ) +
        limbs(barbs, CREAM) +
        limb(
          [
            [350, 316, 8],
            [396, 214, 10],
            [512, 40, 6],
          ],
          OCHRE,
        ) +
        amber
          .map(([x, y, rx, ry]) =>
            placed(
              x,
              y,
              1,
              x * 0.7,
              patch(
                `M${-rx} 4L${-rx * 0.7} ${-ry * 0.8} ${rx * 0.1} ${-ry} ${rx * 0.9} ${-ry * 0.5} ${rx} ${ry * 0.4} ${rx * 0.3} ${ry} ${-rx * 0.6} ${ry * 0.8}Z`,
                BRIGHT,
                spray(-rx * 0.3, -ry * 0.4, rx * 0.9, ry * 0.8, CHALK, 0.9) +
                  spray(rx * 0.4, ry * 0.8, rx, ry * 0.6, RED_OCHRE, 0.9),
              ),
            ),
          )
          .join(""),
    ) +
    fineLines(
      within(
        skin(COAL),
        spots
          .map(
            ([x, y], k) =>
              oval(x, y, 10, 9, HIDE) +
              placed(
                x,
                y,
                1,
                k * 47,
                stroke("M-17-4C-14-18 2-20 10-14M16 4C14 16 0 20-10 14", 9, COAL),
              ),
          )
          .join(""),
      ) +
        strokes(
          [
            [484, 336, 34, 8],
            [484, 350, 34, -6],
            [492, 326, 14, 30],
          ],
          3.5,
          COAL,
        ) +
        oval(488, 343, 7, 6, COAL) +
        oval(506, 343, 12, 7, COAL) +
        strokes(
          [
            [386, 322, 16, -8],
            [516, 250, 14, -8],
            [470, 322, 10, -10],
          ],
          6,
          CHALK,
        ) +
        dots(
          [
            [346, 60],
            [346, 90],
            [346, 120],
            [346, 150],
            [576, 90],
            [576, 120],
            [576, 150],
            [576, 180],
          ],
          6,
          OCHRE,
        ) +
        dots(
          [
            [40, 392],
            [300, 390],
            [22, 200],
            [304, 40],
          ],
          6,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  "Silver Mine": { seed: 229, draw: whiteVeins },
  "Gold Mine": { seed: 230, draw: panningInTheStream },
  "Luxury Resources": { seed: 231, draw: spreadOfTreasures },
};
