import { lined, painted } from "../figures.mjs";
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
import { bulk, farHerd, grass, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const threePuffs = () => {
  const puff = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      shaded(
        [
          [-54, 6, 40, 32],
          [-20, -20, 44, 36],
          [28, -18, 46, 36],
          [58, 8, 38, 30],
          [0, 16, 60, 30],
        ]
          .map(([cx, cy, rx, ry]) => oval(cx, cy, rx, ry, CREAM))
          .join(""),
        spray(-10, -34, 90, 44, CHALK, 1) + spray(10, 54, 110, 34, CLAY, 0.95),
      ),
    );
  const helper = (x, look, skin, pelt, hair) =>
    inPose("standing", {
      at: [x, 288],
      size: 0.8,
      look,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt,
      hair,
      arms: [
        [
          [34, -56],
          [72, -58],
        ],
        [
          [34, -40],
          [76, -36],
        ],
      ],
    });
  const pair = [helper(168, 1, COAL, OCHRE, "long"), helper(432, -1, COAL, CREAM, "bun")];
  return (
    spray(300, 120, 260, 200, "#f0c080", 0.6) +
    hand(560, 50, 0.52, 8, BLOOD) +
    farHerd([
      ["stag", 80, 76, 0.28],
      ["stag", 134, 88, 0.2],
    ]) +
    pigment(
      patch("M-10 330 40 286 100 330V420H-10Z", BLOOD) +
        patch("M20 420C110 384 220 372 300 372S500 384 590 420Z", SOOT) +
        puff(306, 34, 1.12, -4) +
        puff(288, 118, 0.84, 5) +
        puff(306, 184, 0.58, -3) +
        puff(44, 258, 0.24, 0) +
        puff(52, 232, 0.32, 0) +
        puff(42, 198, 0.42, 0) +
        patch(
          "M228 232C260 262 340 262 372 232L382 282C340 316 260 316 218 282Z",
          BLOOD,
          spray(300, 250, 80, 20, RUST, 1),
        ) +
        painted(pair) +
        limbs(
          [
            [
              [262, 382, 14],
              [338, 370, 13],
            ],
            [
              [262, 370, 13],
              [338, 382, 14],
            ],
          ],
          HIDE,
        ),
    ) +
    blaze(300, 376, 0.46) +
    fineLines(
      lined(pair) +
        stroke("M230 262C270 288 330 288 370 262", 8, OCHRE) +
        strokes(
          [
            [232, 292, -4, 14],
            [250, 302, -2, 14],
            [270, 308, -1, 14],
            [290, 310, 0, 14],
            [310, 310, 0, 14],
            [330, 308, 1, 14],
            [350, 302, 2, 14],
            [368, 292, 4, 14],
          ],
          5,
          OCHRE,
        ) +
        dots(
          [
            [270, 346],
            [330, 350],
            [316, 334],
          ],
          4,
          STRAW,
        ) +
        grass(8, 404, COAL),
    )
  );
};

const stonePipe = () => {
  const feather = (x, turn, colour) =>
    placed(
      x,
      262,
      1,
      turn,
      limb(
        [
          [0, -8, 5],
          [0, 20, 5],
        ],
        CREAM,
      ) +
        patch(
          "M0 10C20 34 18 84 0 114-18 84-20 34 0 10Z",
          colour,
          spray(-4, 40, 14, 40, colour === CREAM ? CHALK : RUST, 1),
        ) +
        patch("M-13 82H13C10 98 4 108 0 114-4 108-10 98-13 82Z", COAL),
    );
  const leaf = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      patch(
        "M-34 0C-16-18 14-18 34 0 14 18-16 18-34 0Z",
        BRIGHT,
        spray(-8, -8, 24, 12, STRAW, 0.9),
      ) + stroke("M-30 0H26", 3.4, HIDE),
    );
  return (
    softly(
      [
        [
          [178, 74, 10],
          [196, 40, 26],
          [260, 34, 34],
          [330, 60, 30],
          [410, 40, 40],
          [520, 30, 60],
        ],
      ],
      CREAM,
      14,
    ) +
    spray(170, 120, 170, 130, "#c2662f", 0.8) +
    farHerd([["stag", 520, 340, 0.28, -1]], CLAY, 0.6) +
    hand(560, 116, 0.5, 8, OCHRE) +
    pigment(
      bulk(
        [
          [
            [30, 250, 26],
            [90, 246, 40],
            [180, 242, 50],
            [276, 236, 46],
          ],
        ],
        RED_OCHRE,
        { light: RUST },
      ) +
        patch(
          "M118 96C146 88 198 88 226 96 214 140 212 186 218 236H124C132 186 130 140 118 96Z",
          RED_OCHRE,
          spray(146, 150, 40, 80, RUST, 1) + spray(216, 200, 34, 90, SOOT, 0.7),
        ) +
        shaded(oval(172, 98, 56, 15, BRIGHT), spray(172, 94, 34, 12, CHALK, 1)) +
        limb(
          [
            [280, 236, 32],
            [440, 230, 28],
            [620, 226, 25],
          ],
          CLAY,
        ) +
        limb(
          [
            [284, 228, 9],
            [610, 219, 8],
          ],
          STRAW,
        ) +
        limbs(
          [286, 306, 400, 420, 520].map((x, k) => [
            [x, 218 - (x - 280) * 0.02, 13],
            [x, 248 - (x - 280) * 0.03, 13],
          ]),
          CREAM,
        ) +
        feather(336, 8, CREAM) +
        feather(364, 0, BLOOD) +
        feather(392, -8, CREAM) +
        leaf(80, 344, -20) +
        leaf(158, 366, 14) +
        leaf(242, 344, -10) +
        leaf(216, 390, 6),
    ) +
    fineLines(
      stroke("M140 130Q172 138 204 130M136 148Q172 156 206 148", 6, CREAM) +
        dots(
          [
            [152, 98],
            [170, 94],
            [190, 99],
            [178, 103],
          ],
          4.4,
          BLOOD,
        ) +
        dots(
          [
            [150, 70],
            [192, 62],
            [168, 48],
            [206, 80],
          ],
          4,
          OCHRE,
        ) +
        dots(
          [
            [60, 250],
            [90, 250],
            [120, 214],
            [260, 236],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [300, 372],
            [316, 386],
            [286, 392],
            [120, 392],
            [44, 380],
          ],
          5,
          BRIGHT,
        ) +
        strokes(
          [
            [336, 320, 0, 16],
            [392, 320, 0, 16],
          ],
          3,
          HIDE,
        ),
    )
  );
};

const fishInSmoke = () => {
  const split = (x, colour, light) =>
    placed(
      x,
      0,
      1,
      0,
      limb(
        [
          [0, 72, 7],
          [0, 104, 7],
        ],
        CREAM,
      ) +
        patch(
          "M0 134C-14 116-34 100-44 92-38 120-26 140-14 150-36 180-38 250-26 290L0 334 26 290C38 250 36 180 14 150 26 140 38 120 44 92 34 100 14 116 0 134Z",
          colour,
          spray(-14, 200, 24, 80, light, 1) + spray(0, 330, 44, 44, SOOT, 0.8),
        ) +
        stroke("M-22 182Q0 194 22 182M-26 208Q0 220 26 208M-26 234Q0 246 26 234", 6, CREAM) +
        stroke("M-24 268Q0 280 24 268", 4, SOOT) +
        oval(-10, 294, 6, 6, CREAM) +
        dots([[-10, 294]], 3, COAL) +
        oval(10, 294, 6, 6, CREAM) +
        dots([[10, 294]], 3, COAL),
    );
  const boy = inPose("standing", {
    at: [570, 330],
    size: 0.74,
    look: -1,
    skin: RUST,
    light: STRAW,
    pelt: BLOOD,
    hair: "short",
    arms: [
      [
        [34, -60],
        [66, -66],
      ],
    ],
  });
  const embers = Array.from({ length: 22 }, (unused, k) =>
    shaded(
      oval(
        118 + ((k * 67) % 350),
        374 + ((k * 13) % 20),
        17,
        11,
        [COAL, BLOOD, BRIGHT, EARTH][k % 4],
      ),
      spray(112 + ((k * 67) % 350), 368 + ((k * 13) % 20), 14, 8, k % 4 === 2 ? CHALK : RUST, 0.7),
    ),
  ).join("");
  const smoke = [
    [104, 330],
    [208, 340],
    [380, 340],
    [480, 320],
  ]
    .map(([x, y]) =>
      softly(
        [
          [
            [x, y, 8],
            [x + 14, y - 70, 14],
            [x - 10, y - 150, 16],
            [x + 8, y - 220, 10],
          ],
        ],
        BONE,
        4,
      ),
    )
    .join("");
  return (
    hand(46, 46, 0.52, -10, BLOOD) +
    farHerd([["stag", 546, 74, 0.24, -1]]) +
    pigment(
      patch("M-10 392H610V420H-10Z", HIDE) +
        patch(
          "M78 396V100L292 10 510 100V396Z",
          COAL,
          spray(294, 400, 230, 90, BLOOD, 1) + spray(294, 250, 220, 140, EARTH, 0.7),
        ) +
        boy.paint +
        limbs(
          [
            [
              [72, 400, 40],
              [70, 90, 38],
            ],
            [
              [516, 400, 40],
              [518, 90, 38],
            ],
          ],
          CLAY,
        ) +
        limb(
          [
            [20, 116, 40],
            [150, 52, 42],
            [294, 2, 44],
            [440, 52, 42],
            [566, 116, 40],
          ],
          HIDE,
        ) +
        limb(
          [
            [84, 78, 16],
            [294, 74, 17],
            [506, 78, 16],
          ],
          CLAY,
        ),
    ) +
    smoke +
    pigment(split(172, RUST, STRAW) + split(294, OCHRE, CHALK) + split(416, RUST, STRAW) + embers) +
    fineLines(
      boy.lines +
        strokes(
          [
            [60, 130, 4, 70],
            [80, 230, -4, 80],
            [508, 150, 4, 70],
            [526, 270, -4, 80],
          ],
          5,
          HIDE,
        ) +
        strokes(
          [
            [70, 82, 20, 24],
            [140, 46, 20, 24],
            [210, 20, 18, 26],
            [376, 20, -18, 26],
            [446, 46, -20, 24],
            [512, 80, -20, 24],
          ],
          6,
          OCHRE,
        ) +
        dots(
          [
            [150, 350],
            [250, 352],
            [340, 350],
            [450, 346],
            [360, 320],
            [230, 322],
          ],
          4,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  "Smoke Signals": { seed: 316, draw: threePuffs },
  Pipe: { seed: 317, draw: stonePipe },
  "Smoking Food": { seed: 318, draw: fishInSmoke },
};
