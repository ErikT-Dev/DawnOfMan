import { ground, stagAt } from "../background.mjs";
import { face, person } from "../figures.mjs";
import { fur } from "../fur.mjs";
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
import { bulk, farHerd, grass, patch } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const stitchedMoccasins = () => {
  const sole =
    "M-150-98C-100-112-40-112 2-100L10-50C70-34 140-8 178 34 196 60 190 84 172 92H-142C-164 40-162-40-150-98Z";
  const shoe = (x, y, size, [colour, light, tongue]) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        sole,
        colour,
        spray(-60, -60, 130, 50, light, 0.8) + spray(20, 100, 220, 36, COAL, 0.8),
      ) +
        patch(
          "M2-52C70-36 136-10 168 32 120 40 40 16-8-14Z",
          tongue,
          spray(140, 30, 60, 30, CLAY, 0.8),
        ) +
        patch(
          "M-160-146C-100-158-40-156 14-146L16-84-6-102-26-82-48-104-70-82-92-104-114-82-136-104-154-84Z",
          CREAM,
          spray(-70, -90, 100, 24, CLAY, 0.7),
        ),
    );
  const stitches = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      strokes(
        Array.from({ length: 13 }, (unused, k) => [-132 + k * 23, 56, 0, 24]),
        7,
        CREAM,
      ) +
        dots(
          [
            [30, -30],
            [62, -18],
            [94, -4],
            [126, 14],
          ],
          8,
          BLOOD,
        ) +
        dots(
          [
            [-116, -34],
            [-88, -34],
            [-60, -34],
            [-102, -12],
            [-74, -12],
          ],
          7,
          CREAM,
        ) +
        stroke("M-150-124H8", 6, RED_OCHRE) +
        stroke("M4-88C30-116 52-112 66-92M4-88C34-90 44-76 50-60", 6, COAL),
    );
  return (
    spray(300, 210, 320, 190, "#f8e4a8", 0.6) +
    hand(548, 60, 0.58, 10, BLOOD) +
    farHerd([
      ["bison", 440, 60, 0.48, -1],
      ["bison", 500, 130, 0.38, -1],
    ]) +
    pigment(ground(398, EARTH) + shoe(176, 140, 0.92, [SOOT, HIDE, CLAY])) +
    fineLines(stitches(176, 140, 0.92)) +
    pigment(
      shoe(404, 308, 0.98, [RED_OCHRE, RUST, STRAW]) +
        [
          [60, 330],
          [96, 366],
          [40, 384],
        ]
          .map(([x, y]) =>
            placed(x, y, 0.7, 24, oval(0, 0, 12, 20, CLAY) + oval(0, 28, 9, 11, CLAY)),
          )
          .join(""),
    ) +
    fineLines(stitches(404, 308, 0.98) + grass(5, 404, SOOT))
  );
};

const fringedDress = () => {
  const woman = person({
    size: 1.1,
    skin: "#6a2412",
    light: "#d87a44",
    pelt: "#f4e4c0",
    mark: "#f8f0dc",
    isFront: true,
    hair: "long",
    hip: [190, 236],
    chest: [190, 142],
    head: [190, 72],
    arms: [
      [
        [126, 190],
        [104, 252],
      ],
      [
        [254, 190],
        [276, 252],
      ],
    ],
    legs: [
      [
        [176, 320],
        [172, 380],
        [152, 386],
      ],
      [
        [204, 320],
        [208, 380],
        [228, 386],
      ],
    ],
  });
  const fringe = (fromX, fromY, toX, toY, count, dx, dy) =>
    Array.from({ length: count }, (unused, k) => [
      fromX + ((toX - fromX) * k) / (count - 1),
      fromY + ((toY - fromY) * k) / (count - 1),
      dx,
      dy,
    ]);
  return (
    spray(210, 210, 250, 210, "#e8b880", 0.75) +
    hand(548, 56, 0.56, 10, BLOOD) +
    hand(48, 336, 0.56, -10, BLOOD) +
    farHerd([["stag", 56, 60, 0.24]]) +
    pigment(
      ground(394, "#5a1c10") +
        stagAt(470, 246, 0.86, "#7a2414") +
        woman.paint +
        shaded(
          fill(
            "M152 116C176 132 204 132 228 116L292 176 268 210 236 186C238 240 254 290 270 340H110C126 290 142 240 144 186L112 210 88 176Z",
            "#e8c27a",
          ),
          spray(190, 210, 40, 120, "#f6ead0", 0.8) + spray(190, 344, 100, 26, "#7c3a1c", 0.75),
        ) +
        strokes(
          [
            ...fringe(114, 344, 266, 344, 13, 0, 34),
            ...fringe(92, 184, 114, 212, 4, -14, 26),
            ...fringe(288, 184, 266, 212, 4, 14, 26),
          ],
          7,
          "#e8b468",
        ),
    ) +
    fineLines(
      within(
        `<path d="M0 0H600V128H0ZM0 236H86V300H0ZM60 220H134V300H60ZM246 220H320V300H246Z"/>`,
        woman.lines,
      ) +
        stroke("M138 168 154 184 170 168 186 184 202 168 218 184 234 168", 8, "#a4281a") +
        stroke("M146 200H234", 6, "#17100c") +
        stroke("M144 250H238M134 292H248", 6, "#17100c") +
        dots(
          [
            [152, 271],
            [172, 271],
            [192, 271],
            [212, 271],
            [232, 271],
          ],
          7,
          "#a4281a",
        ) +
        dots(
          [
            [136, 318],
            [160, 318],
            [184, 318],
            [208, 318],
            [232, 318],
            [252, 318],
          ],
          6,
          "#17100c",
        ) +
        dots([[190, 140]], 9, "#17100c"),
    )
  );
};

const stiffSleeve = () => {
  const head = face({
    at: [216, 104],
    size: 2.05,
    skin: RUST,
    light: STRAW,
    hair: "long",
    mark: CHALK,
  });
  const cast = [
    [
      [190, 246, 84],
      [224, 336, 96],
      [262, 348, 88],
      [350, 306, 82],
      [430, 262, 68],
    ],
  ];
  const palm = [
    [
      [436, 260, 48],
      [474, 240, 54],
    ],
    [
      [474, 222, 22],
      [510, 206, 21],
      [530, 216, 16],
    ],
    [
      [482, 238, 22],
      [520, 226, 21],
      [540, 236, 16],
    ],
    [
      [486, 256, 21],
      [520, 248, 19],
      [536, 256, 15],
    ],
    [
      [456, 222, 22],
      [462, 192, 19],
      [474, 176, 13],
    ],
  ];
  return (
    spray(320, 220, 310, 200, "#b8864e", 0.65) +
    hand(48, 56, 0.56, -10, OCHRE) +
    farHerd(
      [
        ["stag", 400, 60, 0.28, -1],
        ["stag", 470, 74, 0.22, -1],
        ["bison", 540, 350, 0.5, -1],
      ],
      CLAY,
      0.5,
    ) +
    pigment(
      bulk(
        [
          [
            [184, 172, 74],
            [176, 214, 120],
            [166, 300, 170],
            [160, 430, 180],
          ],
        ],
        HIDE,
        { light: RUST, shade: SOOT },
      ) +
        limb(
          [
            [60, 400, 60],
            [160, 390, 90],
            [262, 408, 60],
          ],
          BLOOD,
        ) +
        head.paint +
        limb(
          [
            [178, 190, 13],
            [300, 236, 13],
            [402, 292, 13],
          ],
          OCHRE,
        ) +
        bulk(palm, RUST, { light: STRAW, shade: HIDE }) +
        bulk(cast, CREAM, { light: CHALK, shade: CLAY }) +
        limbs(
          [
            [
              [194, 312, 14],
              [272, 286, 14],
            ],
            [
              [262, 394, 14],
              [252, 302, 14],
            ],
            [
              [334, 356, 14],
              [306, 280, 14],
            ],
            [
              [400, 318, 14],
              [372, 252, 14],
            ],
          ],
          EARTH,
        ),
    ) +
    fineLines(
      head.lines +
        dots(
          Array.from({ length: 8 }, (unused, k) => [
            128 + k * 17,
            176 + Math.sin((k * Math.PI) / 7) * 26,
          ]),
          7,
          CHALK,
        ) +
        stroke(
          "M250 302 238 284M252 302 264 282M306 280 294 264M308 280 318 262M372 252 360 236M374 252 384 234",
          6,
          EARTH,
        ) +
        within(
          limb(
            [
              [60, 400, 60],
              [160, 390, 90],
              [262, 408, 60],
            ],
            COAL,
          ),
          fur(4, 40, 40, 350, 240, 60, 0, 16, 3.4, [COAL, CLAY]),
        ) +
        stroke("M554 190 578 170M562 222 592 214M552 160 562 138", 7, CREAM) +
        dots(
          [
            [420, 370],
            [444, 378],
            [468, 370],
            [492, 378],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Footwear: { seed: 178, draw: stitchedMoccasins },
  "Buckskin Clothing": { seed: 179, draw: fringedDress },
  "Raw Hide Plaster": { seed: 180, draw: stiffSleeve },
};
