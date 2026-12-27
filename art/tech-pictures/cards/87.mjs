import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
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
import { farHerd, fist, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { STANDING, posed } from "../small_parts.mjs";

const oddBlock = () => {
  const mason = inPose("kneeling", {
    at: [474, 266],
    size: 1,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: RED_OCHRE,
    hair: "bun",
    arms: [
      [
        [56, -98],
        [110, -104],
      ],
      [
        [54, -40],
        [106, -34],
      ],
    ],
  });
  const greys = ["#8d8073", "#75695e", "#a3947f", "#6b5d50"];
  const block = ([left, top, right, bottom], k) =>
    patch(
      `M${left + 5} ${top + 3}L${right - 3} ${top - 2 + (k % 3) * 2} ${right} ${bottom - 4} ${left} ${bottom}Z`,
      greys[k % 4],
      spray(left + 30, top + 10, 60, 24, CHALK, 0.6) +
        spray(right - 20, bottom, 70, 22, SOOT, 0.75),
    );
  const blocks = [
    [-20, 58, 56, 128],
    [-20, 138, 96, 208],
    [106, 134, 186, 208],
    [-20, 218, 66, 290],
    [76, 218, 178, 290],
    [188, 246, 284, 290],
    [-20, 300, 116, 368],
    [126, 300, 236, 368],
    [246, 300, 352, 368],
    [362, 350, 440, 368],
  ];
  return (
    spray(300, 200, 320, 200, "#f8e4a8", 0.55) +
    hand(552, 60, 0.56, 10, BLOOD) +
    farHerd([
      ["stag", 380, 50, 0.24, -1],
      ["stag", 436, 62, 0.17, -1],
    ]) +
    pigment(
      patch("M-10 372H610V420H-10Z", SOOT, spray(300, 374, 320, 14, HIDE, 0.8)) +
        blocks.map(block).join("") +
        patch(
          "M250 116 366 124 370 226 306 230 300 200 246 192Z",
          RED_OCHRE,
          spray(290, 136, 50, 34, RUST, 0.95) + spray(350, 222, 60, 30, SOOT, 0.7),
        ) +
        mason.paint +
        limb(
          [
            [214, -10, 7],
            [213, 92, 7],
          ],
          EARTH,
        ) +
        patch("M200 88H227L214 126Z", COAL, "") +
        limb(
          [
            [392, 392, 13],
            [440, 386, 13],
          ],
          OCHRE,
        ) +
        limb(
          [
            [440, 386, 17],
            [486, 380, 11],
          ],
          "#a3947f",
        ),
    ) +
    fineLines(
      mason.lines +
        dots(
          [
            [280, 150],
            [296, 172],
            [332, 148],
            [342, 196],
            [322, 212],
          ],
          5,
          SOOT,
        ) +
        strokes(
          [
            [238, 134, -18, -8],
            [234, 156, -20, 0],
            [238, 178, -18, 8],
          ],
          7,
          BLOOD,
        ) +
        dots(
          [
            [24, 166],
            [40, 182],
            [70, 158],
            [136, 160],
            [160, 184],
            [100, 242],
            [126, 262],
            [20, 246],
            [214, 268],
            [150, 322],
            [190, 346],
            [40, 330],
            [76, 350],
            [280, 324],
            [316, 344],
          ],
          4,
          SOOT,
        ) +
        dots(
          [
            [260, 238],
            [278, 236],
            [242, 228],
            [520, 392],
            [544, 386],
            [340, 394],
          ],
          6,
          BONE,
        ),
    )
  );
};

const trowelOfPaste = () => {
  const layer = fist({
    at: [524, 86],
    size: 0.8,
    turn: 128,
    skin: RUST,
    light: STRAW,
    elbow: [-230, 30],
  });
  const brick = ([left, top, right, bottom], k) =>
    patch(
      `M${left + 4} ${top + 2}L${right - 2} ${top} ${right} ${bottom - 2} ${left} ${bottom}Z`,
      k % 3 === 1 ? BLOOD : RED_OCHRE,
      spray(left + 40, top + 6, 70, 26, RUST, 0.95) + spray(right - 30, bottom, 90, 22, SOOT, 0.75),
    );
  const bricks = [
    [-30, 166, 118, 230],
    [130, 166, 282, 230],
    [-30, 262, 46, 326],
    [58, 262, 214, 326],
    [226, 262, 384, 326],
    [396, 262, 552, 326],
    [564, 262, 640, 326],
    [-30, 356, 130, 420],
    [142, 356, 300, 420],
    [312, 356, 468, 420],
    [480, 356, 640, 420],
  ];
  return (
    spray(300, 160, 320, 190, "#a86a3e", 0.75) +
    farHerd(
      [
        ["stag", 330, 60, 0.26],
        ["stag", 386, 76, 0.18],
      ],
      CLAY,
      0.6,
    ) +
    hand(46, 44, 0.48, -10, OCHRE) +
    pigment(
      patch(
        "M-10 162H290V236H610V420H-10Z",
        CREAM,
        spray(100, 240, 160, 20, CHALK, 0.9) + spray(400, 420, 330, 160, CLAY, 0.55),
      ) +
        bricks.map(brick).join("") +
        patch(
          "M288 240C310 210 360 222 400 206 450 190 500 214 540 236 556 246 548 256 520 256H290Z",
          CHALK,
          spray(460, 250, 120, 18, CLAY, 0.7),
        ) +
        patch(
          "M286 236C340 194 400 152 456 128L494 176C430 212 360 236 286 236Z",
          "#8d8073",
          spray(410, 160, 60, 24, CHALK, 0.95) + spray(400, 222, 110, 20, SOOT, 0.7),
        ) +
        limb(
          [
            [474, 150, 14],
            [496, 116, 15],
          ],
          SOOT,
        ) +
        limb(
          [
            [490, 122, 28],
            [552, 44, 32],
          ],
          OCHRE,
        ) +
        layer.paint +
        patch("M94 88H254L234 150H116Z", HIDE, spray(130, 104, 50, 24, CLAY, 0.9)) +
        shaded(oval(174, 88, 82, 18, CHALK), spray(200, 98, 60, 12, CLAY, 0.7)) +
        limb(
          [
            [196, 90, 13],
            [236, 24, 12],
          ],
          STRAW,
        ),
    ) +
    fineLines(
      layer.lines +
        stroke(
          "M110 118 126 104 142 118 158 104 174 118 190 104 206 118 222 104 238 118",
          6,
          CREAM,
        ) +
        dots(
          [
            [300, 150],
            [328, 128],
            [356, 154],
            [316, 178],
            [386, 116],
            [280, 130],
            [420, 100],
          ],
          5,
          CHALK,
        ) +
        dots(
          [
            [24, 186],
            [58, 206],
            [90, 188],
            [176, 190],
            [220, 208],
            [90, 288],
            [140, 304],
            [176, 284],
            [264, 286],
            [320, 306],
            [440, 288],
            [500, 304],
            [180, 382],
            [240, 398],
            [350, 380],
            [410, 396],
            [530, 384],
          ],
          4.5,
          SOOT,
        ) +
        strokes(
          [
            [320, 240, 50, -4],
            [420, 236, 60, 0],
          ],
          4,
          CLAY,
        ),
    )
  );
};

const bricksToHorizon = () => {
  const rows = [
    [106, 0.36],
    [130, 0.48],
    [162, 0.62],
    [204, 0.8],
    [260, 1.02],
    [334, 1.3],
  ];
  const bricks = rows.flatMap(([y, size], row) =>
    Array.from({ length: 13 }, (unused, k) => ({
      x: 300 + (k - 6 + (row % 2) * 0.5) * 124 * size,
      y,
      size,
      k: k + row,
    })).filter(({ x }) => x > -70 && x < 670),
  );
  const brick = ({ x, y, size, k }) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-42-20 44-22 54 14-54 16Z",
        k % 3 === 0 ? STRAW : OCHRE,
        spray(-14, -16, 40, 18, CHALK, 0.7),
      ) + patch("M-54 17 54 15 52 36-52 38Z", HIDE, spray(0, 40, 60, 14, SOOT, 0.8)),
    );
  const worker = posed({
    at: [128, 58],
    size: 1.15,
    look: 1,
    skin: COAL,
    pelt: CREAM,
    ...STANDING,
    arms: [
      [
        [16, -24],
        [34, -20],
      ],
      [
        [14, -18],
        [34, -12],
      ],
    ],
  });
  return (
    spray(300, 60, 320, 90, "#d8803e", 0.85) +
    farHerd(
      [
        ["bison", 300, 58, 0.34],
        ["bison", 350, 64, 0.26],
      ],
      CLAY,
      0.7,
    ) +
    pigment(
      patch(
        "M-10 92C140 84 460 84 610 92V420H-10Z",
        SOOT,
        spray(300, 96, 320, 16, HIDE, 0.8) + spray(300, 420, 330, 60, COAL, 0.8),
      ) +
        shaded(oval(478, 46, 38, 36, STRAW), spray(468, 36, 26, 24, CHALK, 0.8)) +
        worker +
        patch("M164 26H204L208 48H162Z", OCHRE, "") +
        bricks.map(brick).join("") +
        limbs(
          [
            [
              [48, 286, 20],
              [212, 280, 20],
            ],
            [
              [30, 376, 22],
              [230, 374, 22],
            ],
            [
              [48, 286, 20],
              [30, 376, 22],
            ],
            [
              [212, 280, 20],
              [230, 374, 22],
            ],
            [
              [4, 332, 18],
              [30, 332, 20],
            ],
          ],
          BLOOD,
        ),
    ) +
    fineLines(
      placed(
        384,
        326,
        1.15,
        -8,
        oval(0, 6, 13, 10, SOOT) +
          [
            [-16, -6],
            [-6, -13],
            [7, -13],
            [17, -5],
          ]
            .map(([x, y]) => oval(x, y, 5, 6, SOOT))
            .join(""),
      ) +
        strokes(
          bricks
            .filter(({ size }) => size > 0.7)
            .flatMap(({ x, y, size, k }) => [
              [x - 26 * size, y - (4 + (k % 3) * 3) * size, 18 * size, 5 * size],
              [x + 8 * size, y + 4 * size, 16 * size, -6 * size],
            ]),
          4,
          CLAY,
        ) +
        strokes(
          [
            [424, 40, -16, -3],
            [430, 18, -14, -8],
            [532, 40, 16, -3],
            [526, 18, 14, -8],
          ],
          6,
          STRAW,
        ),
    )
  );
};

export const TECHS = {
  Masonry: { seed: 256, draw: oddBlock },
  Mortar: { seed: 257, draw: trowelOfPaste },
  Bricks: { seed: 258, draw: bricksToHorizon },
};
