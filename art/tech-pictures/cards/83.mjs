import { ground } from "../background.mjs";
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
import { bulk, farHerd, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { STANDING, posed } from "../small_parts.mjs";
import { jar } from "../trade_parts.mjs";

const decoratedDoorway = () => {
  const woman = inPose("standing", {
    at: [510, 210],
    size: 0.82,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "bun",
    arms: [
      [
        [30, -100],
        [62, -128],
      ],
      [
        [34, -78],
        [66, -104],
      ],
    ],
  });
  const arch =
    "M124 420C124 300 118 200 140 130 170 60 236 44 290 44S410 60 440 130C462 200 456 300 456 420Z";
  const door =
    "M168 420C168 310 164 220 182 166 204 112 250 98 290 98S376 112 398 166C416 220 412 310 412 420Z";
  const leaves = [
    [196, 178, 12],
    [228, 206, 8],
    [264, 220, 4],
    [302, 222, -4],
    [340, 210, -8],
    [374, 184, -12],
  ];
  const discs = [
    [62, 118, CREAM, BLOOD],
    [62, 226, OCHRE, SOOT],
    [62, 334, BLOOD, CREAM],
  ];
  return (
    spray(300, 200, 330, 220, "#e0a878", 0.55) +
    pigment(
      patch(
        arch,
        CREAM,
        spray(150, 260, 30, 190, CHALK, 0.9) + spray(446, 280, 34, 190, CLAY, 0.85),
      ) +
        patch(door, COAL, spray(290, 420, 130, 90, HIDE, 0.95)) +
        limb(
          [
            [186, 160, 6],
            [240, 196, 6],
            [290, 204, 6],
            [340, 196, 6],
            [394, 160, 6],
          ],
          OCHRE,
        ) +
        leaves
          .map(([x, y, turn], k) =>
            placed(
              x,
              y,
              1,
              turn,
              patch(
                "M0-26C16-10 16 12 0 28-16 12-16-10 0-26Z",
                [RED_OCHRE, OCHRE, CREAM][k % 3],
                "",
              ),
            ),
          )
          .join("") +
        limbs(
          [
            [
              [262, 58, 28],
              [206, 50, 26],
              [176, 4, 9],
            ],
            [
              [318, 58, 28],
              [374, 50, 26],
              [404, 4, 9],
            ],
          ],
          SOOT,
        ) +
        patch(
          "M256 32C276 24 304 24 324 32 326 62 312 84 304 116H276C268 84 254 62 256 32Z",
          CHALK,
          spray(310, 80, 26, 50, CLAY, 0.85),
        ) +
        discs
          .map(([x, y, colour]) =>
            shaded(oval(x, y, 38, 37, colour), spray(x + 12, y + 20, 34, 24, SOOT, 0.5)),
          )
          .join("") +
        patch("M462 334H566L576 420H454Z", HIDE, spray(490, 344, 60, 20, CLAY, 0.9)) +
        woman.paint +
        shaded(oval(450, 100, 24, 24, RED_OCHRE), "") +
        ground(404, EARTH),
    ) +
    fineLines(
      woman.lines +
        dots(
          [
            [274, 58],
            [306, 58],
          ],
          7,
          COAL,
        ) +
        [190, 232, 274, 316, 358, 396]
          .map((y) =>
            stroke(`M132 ${y}L146 ${y - 16} 160 ${y}M420 ${y}L434 ${y - 16} 448 ${y}`, 8, BLOOD),
          )
          .join("") +
        stroke("M166 120C186 88 206 78 236 72M414 120C394 88 374 78 344 72", 8, BLOOD) +
        discs
          .map(
            ([x, y, , inner]) =>
              stroke(
                `M${x - 20} ${y}A20 20 0 1 1 ${x + 20} ${y}A20 20 0 1 1 ${x - 20} ${y}`,
                7,
                inner,
              ) + dots([[x, y]], 6, inner),
          )
          .join("") +
        dots([[450, 100]], 8, CREAM) +
        stroke("M476 370H556", 7, CREAM),
    )
  );
};

const squareHearth = () => {
  const cat = [
    [
      [92, 340, 74],
      [96, 290, 58],
      [104, 250, 42],
    ],
    [
      [108, 222, 58],
      [112, 226, 56],
    ],
    [
      [90, 206, 22],
      [84, 178, 7],
    ],
    [
      [128, 206, 22],
      [136, 178, 7],
    ],
    [
      [66, 362, 24],
      [34, 350, 19],
      [26, 312, 15],
      [44, 292, 9],
    ],
    [
      [104, 330, 26],
      [112, 374, 19],
    ],
    [
      [82, 340, 30],
      [84, 376, 22],
    ],
  ];
  return (
    spray(300, 220, 280, 200, "#d07a3a", 0.8) +
    farHerd(
      [
        ["stag", 160, 96, 0.22],
        ["bison", 440, 96, 0.36, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      limbs(
        [
          [
            [-10, 76, 30],
            [150, 40, 32],
            [300, 14, 34],
            [450, 40, 32],
            [610, 76, 30],
          ],
          [
            [24, 70, 30],
            [20, 240, 32],
            [24, 420, 34],
          ],
          [
            [576, 70, 30],
            [580, 240, 32],
            [576, 420, 34],
          ],
        ],
        SOOT,
      ) +
        patch("M-10 372C160 360 440 364 610 374V420H-10Z", EARTH, "") +
        patch(
          "M176 246H444L494 340H126Z",
          CREAM,
          spray(220, 260, 110, 30, CHALK, 0.9) + spray(450, 330, 80, 40, CLAY, 0.8),
        ) +
        patch(
          "M126 338H494L488 402H132Z",
          CLAY,
          spray(200, 346, 120, 24, STRAW, 0.8) + spray(330, 406, 200, 30, HIDE, 0.9),
        ) +
        patch("M212 262H408L440 322H178Z", COAL, spray(310, 310, 110, 40, BLOOD, 0.95)) +
        limbs(
          [
            [
              [230, 306, 16],
              [380, 290, 15],
            ],
            [
              [236, 288, 15],
              [392, 308, 16],
            ],
          ],
          SOOT,
        ) +
        blaze(262, 308, 1.02) +
        blaze(356, 308, 1.05) +
        blaze(308, 310, 1.6) +
        bulk(cat, CREAM, { light: CHALK, shade: CLAY }) +
        patch(
          "M462 252C446 300 456 356 484 380H556C582 356 588 300 572 252Z",
          COAL,
          spray(484, 300, 30, 50, HIDE, 0.95),
        ) +
        shaded(oval(518, 250, 58, 15, HIDE), "") +
        limb(
          [
            [478, 248, 12],
            [518, 214, 11],
            [558, 248, 12],
          ],
          COAL,
        ),
    ) +
    fineLines(
      stroke(
        `M146 384${Array.from({ length: 12 }, (unused, k) => `l27.500 ${k % 2 ? 26 : -26}`).join("")}`,
        8,
        BLOOD,
      ) +
        dots(
          [
            [98, 220],
            [122, 220],
          ],
          5,
          COAL,
        ) +
        stroke("M110 230V236M110 236Q104 244 98 240M110 236Q116 244 122 240", 4, SOOT) +
        strokes(
          [
            [66, 300, 24, 6],
            [62, 320, 28, 6],
            [66, 340, 26, 4],
          ],
          6,
          CLAY,
        ) +
        stroke("M466 304Q518 324 574 304", 8, OCHRE) +
        stroke("M500 200C492 186 508 176 500 160M530 196C522 182 538 172 530 156", 7, BONE) +
        dots(
          [
            [270, 150],
            [310, 110],
            [340, 160],
            [370, 130],
            [250, 190],
            [290, 86],
          ],
          5,
          STRAW,
        ),
    )
  );
};

const twoJars = () => {
  const jar = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-20-48H20L16-32C44-20 50 14 30 38 14 50-14 50-30 38-50 14-44-20-16-32Z",
        colour,
        spray(-18, -8, 28, 32, light, 0.9) + spray(24, 36, 40, 28, SOOT, 0.7),
      ),
    );
  const woman = inPose("standing", {
    at: [184, 256],
    size: 1.02,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "long",
    chest: [2, -80],
    head: [10, -138],
    arms: [
      [
        [-50, -114],
        [-22, -186],
      ],
      [
        [60, -62],
        [82, 4],
      ],
    ],
  });
  const river =
    "M610 104C540 108 500 150 452 186 410 220 452 262 480 300 504 334 476 380 470 420H610Z";
  return (
    spray(220, 200, 300, 220, "#a86a3e", 0.75) +
    hand(48, 330, 0.54, -10, OCHRE) +
    farHerd(
      [
        ["stag", 70, 90, 0.24],
        ["bison", 330, 60, 0.36, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      patch(
        river,
        CREAM,
        spray(560, 170, 70, 60, CHALK, 0.9) + spray(480, 280, 60, 150, CLAY, 0.75),
      ) +
        limb(
          [
            [330, 420, 40],
            [344, 350, 30],
            [396, 300, 24],
            [380, 240, 19],
            [402, 180, 15],
            [480, 116, 12],
            [610, 62, 9],
          ],
          OCHRE,
        ) +
        jar(196, 58, 1.12, OCHRE, STRAW) +
        woman.paint +
        jar(262, 214, 1.02, BLOOD, RUST) +
        limb(
          [
            [241, 196, 22],
            [286, 226, 21],
            [270, 256, 17],
          ],
          RUST,
        ) +
        posed({
          at: [414, 144],
          size: 1.05,
          look: 1,
          skin: RUST,
          pelt: CREAM,
          ...STANDING,
          arms: [
            [
              [14, -52],
              [8, -70],
            ],
            [
              [-12, -50],
              [-2, -70],
            ],
          ],
        }) +
        jar(420, 62, 0.4, OCHRE, STRAW) +
        ground(404, EARTH),
    ) +
    fineLines(
      woman.lines +
        stroke("M154 62 168 48 182 62 196 48 210 62 224 48 238 62", 7, BLOOD) +
        stroke("M224 210 236 198 248 210 260 198 272 210 284 198 296 210", 6, CREAM) +
        within(
          fill(river, COAL),
          ripples(
            [
              [540, 150, 3],
              [480, 200, 5],
              [470, 240, 5],
              [500, 290, 4],
              [510, 340, 4],
              [490, 384, 5],
            ],
            6,
            HIDE,
          ),
        ) +
        strokes(
          [
            [250, 20, 10, -10],
            [252, 46, 14, 0],
            [138, 24, -10, -10],
          ],
          6,
          CHALK,
        ),
    )
  );
};

export const TECHS = {
  "Home Decoration": { seed: 244, draw: decoratedDoorway },
  Hearth: { seed: 245, draw: squareHearth },
  "Water Carrying": { seed: 246, draw: twoJars },
};
