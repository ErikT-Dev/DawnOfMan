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
import { BLOOD, BONE, CHALK, CLAY, COAL, CREAM, HIDE, OCHRE, SOOT, STRAW } from "../palette.mjs";
import { bandsOn, bulk, farHerd, grass, patch, ripples } from "../patches.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";
import { jar } from "../trade_parts.mjs";

const dryingBowls = () => {
  const bowl = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      shaded(
        fill("M-116-46C-122 20-70 74 0 74S122 20 116-46Z", colour),
        spray(-54, -6, 60, 60, light, 0.9) + spray(66, 50, 70, 60, "#3a1008", 0.85),
      ) +
        oval(0, -46, 116, 27, "#4a180c") +
        oval(0, -40, 98, 18, "#2a0e08") +
        stroke("M-116-46C-110-80 110-80 116-46", 9, light),
    );
  const reach = [
    [
      [620, 60, 62],
      [540, 70, 48],
      [474, 92, 44],
    ],
    [
      [474, 86, 24],
      [434, 82, 19],
      [408, 96, 13],
    ],
    [
      [474, 98, 24],
      [430, 104, 19],
      [402, 118, 13],
    ],
    [
      [474, 110, 22],
      [440, 126, 18],
      [416, 138, 12],
    ],
  ];
  return (
    spray(300, 230, 320, 190, "#f8e4b0", 0.75) +
    hand(50, 60, 0.56, -10, "#8c2a17") +
    hand(124, 48, 0.48, 6, "#8c2a17") +
    pigment(
      fill("M10 380C120 366 480 366 590 380L596 396H4Z", "#5a3018") +
        bowl(300, 140, 0.94, "#b04a24", "#f0a070") +
        bowl(158, 306, 1.08, "#9a3c1c", "#e08a58") +
        bowl(442, 306, 1.08, "#b04a24", "#f0a070") +
        reach
          .map((points) =>
            limb(
              points.map(([x, y, width]) => [x, y, width + 7]),
              "#1c0a06",
            ),
          )
          .join("") +
        limbs(reach, "#6a2814") +
        oval(406, 104, 9, 7, "#d8c8b8"),
    ) +
    fineLines(
      dots(around(9, 158, 312, 92, 40, 0.35, 3), 6, "#5a1c0c") +
        dots(around(9, 442, 312, 92, 40, 0.35, 3), 6, "#5a1c0c") +
        dots(around(9, 300, 146, 80, 34, 0.35, 3), 5.4, "#5a1c0c") +
        stroke("M548 48 552 96M564 46 568 94", 4.4, CREAM) +
        dots(
          [
            [396, 134],
            [390, 152],
            [400, 168],
          ],
          4,
          "#5a7a88",
        ) +
        stroke("M286 372C296 366 306 366 314 372", 3, CREAM),
    )
  );
};

const shinCast = () => {
  const leg = [
    [
      [-30, 50, 132],
      [100, 92, 118],
      [214, 138, 98],
    ],
    [
      [214, 138, 96],
      [330, 222, 88],
      [452, 306, 54],
    ],
    [
      [452, 306, 56],
      [506, 326, 50],
      [574, 286, 28],
    ],
  ];
  const cast = [
    [
      [252, 164, 124],
      [334, 224, 128],
      [418, 284, 96],
    ],
  ];
  const splint = (offX, offY) => [
    [226 + offX, 144 + offY, 17],
    [330 + offX, 220 + offY, 19],
    [444 + offX, 302 + offY, 16],
  ];
  const helper = [
    [
      [150, 430, 74],
      [204, 356, 54],
      [250, 290, 44],
    ],
    [
      [250, 296, 23],
      [276, 262, 20],
      [294, 228, 15],
    ],
    [
      [244, 284, 22],
      [252, 250, 19],
      [268, 214, 14],
    ],
    [
      [262, 304, 22],
      [302, 284, 19],
      [326, 254, 14],
    ],
  ];
  const other = [
    [
      [566, 60, 74],
      [500, 126, 54],
      [446, 172, 44],
    ],
    [
      [450, 166, 22],
      [410, 182, 19],
      [380, 206, 14],
    ],
    [
      [454, 184, 22],
      [426, 212, 19],
      [402, 236, 14],
    ],
    [
      [440, 156, 21],
      [400, 158, 18],
      [364, 176, 13],
    ],
  ];
  const wrapped = limbs(cast, OCHRE);
  return (
    spray(300, 200, 320, 200, "#d8b080", 0.55) +
    hand(50, 338, 0.56, -10, BLOOD) +
    farHerd([
      ["bison", 330, 50, 0.56, -1],
      ["stag", 256, 46, 0.2],
    ]) +
    pigment(
      bulk(leg, "#5a2412", { light: "#a4562c" }) +
        limb(
          [
            [-30, 40, 160],
            [46, 70, 152],
          ],
          CREAM,
        ) +
        shaded(
          wrapped,
          spray(320, 164, 130, 60, STRAW, 0.95) + spray(330, 300, 130, 50, HIDE, 0.85),
        ) +
        limbs([splint(28, -42), splint(-30, 42)], SOOT) +
        bulk(helper, COAL, { light: "#5a2f1a", shade: COAL }) +
        bulk(other, COAL, { light: "#5a2f1a", shade: COAL }) +
        limbs(
          [
            [
              [452, 404, 13],
              [524, 384, 15],
              [596, 356, 13],
            ],
            [
              [576, 334, 13],
              [600, 378, 15],
            ],
          ],
          HIDE,
        ),
    ) +
    fineLines(
      within(
        wrapped + limbs([splint(28, -42), splint(-30, 42)], COAL),
        strokes(
          [
            [262, 172],
            [306, 204],
            [350, 236],
            [394, 268],
          ].map(([x, y]) => [x + 46, y - 62, -88, 122]),
          9,
          CHALK,
        ),
      ) +
        within(
          limb(
            [
              [-30, 40, 160],
              [46, 70, 152],
            ],
            COAL,
          ),
          fur(4, 34, -10, -20, 130, 170, 4, 16, 3.6, [SOOT, HIDE]),
        ) +
        bandsOn(
          [
            [150, 114, 1.95, 44],
            [172, 122, 1.95, 42],
            [192, 380, 0.7, 25],
            [178, 398, 0.7, 28],
            [520, 104, 0.8, 26],
            [536, 88, 0.8, 28],
          ],
          6,
        ) +
        dots(
          [
            [470, 306],
            [484, 314],
            [498, 318],
            [512, 317],
          ],
          4.4,
          CREAM,
        ) +
        grass(5, 404, SOOT),
    )
  );
};

const treadingClay = () => {
  const leg = (x) => [
    [
      [x - 16, -30, 92],
      [x - 4, 110, 78],
      [x, 214, 52],
      [x + 2, 262, 58],
    ],
    [
      [x, 262, 58],
      [x + 52, 276, 48],
      [x + 98, 290, 34],
    ],
  ];
  const toes = (x) =>
    [0, 1, 2, 3, 4]
      .map((k) => oval(x + 122 - k * 14, 284 + k * 7, 13 - k * 0.8, 10, "#2a140c"))
      .join("");
  const nails = (x) =>
    [0, 1, 2, 3, 4].map((k) => oval(x + 128 - k * 14, 282 + k * 7, 4, 3, STRAW)).join("");
  const jar = patch(
    "M-34-62H34L28-42C62-26 66 24 34 54H-34C-66 24-62-26-28-42Z",
    OCHRE,
    spray(-18, -10, 34, 50, CREAM, 0.7) + spray(20, 50, 50, 30, SOOT, 0.6),
  );
  const lump = (x, y, r) =>
    patch(
      `M${x - r} ${y + r * 0.5}C${x - r * 1.1} ${y - r} ${x + r} ${y - r * 1.2} ${x + r * 1.1} ${y + r * 0.4} ${x + r * 0.6} ${y + r} ${x - r * 0.6} ${y + r} ${x - r} ${y + r * 0.5}Z`,
      BONE,
      spray(x + r * 0.4, y + r * 0.7, r, r * 0.8, HIDE, 0.8),
    );
  return (
    spray(290, 180, 320, 190, "#c2662f", 0.5) +
    hand(262, 58, 0.54, -4, STRAW) +
    farHerd([["bison", 544, 60, 0.56, -1]], CLAY, 0.6) +
    pigment(
      patch(
        "M4 390C-4 320 60 282 150 274 260 262 330 280 420 268 520 262 592 310 598 390L598 420H4Z",
        BONE,
        spray(170, 280, 190, 30, CHALK, 0.9) + spray(300, 412, 330, 70, HIDE, 0.8),
      ) +
        oval(196, 306, 118, 27, HIDE) +
        oval(424, 312, 122, 28, HIDE) +
        bulk(leg(140), "#2a140c", { light: "#8a4526", shade: COAL }) +
        toes(140) +
        bulk(leg(366), "#2a140c", { light: "#8a4526", shade: COAL }) +
        toes(366) +
        patch(
          "M92 290C120 312 180 326 270 312 290 312 300 322 280 334 210 350 110 338 82 312ZM318 296C346 320 420 332 496 318 520 316 528 328 508 340 430 356 336 344 308 318Z",
          BONE,
          "",
        ) +
        placed(546, 210, 0.84, 0, jar) +
        lump(40, 262, 26) +
        lump(78, 244, 18) +
        lump(30, 226, 14),
    ) +
    fineLines(
      nails(140) +
        nails(366) +
        bandsOn(
          [
            [138, 140, 0.03, 34],
            [138, 156, 0.03, 33],
            [139, 172, 0.03, 31],
            [364, 140, 0.03, 34],
            [364, 156, 0.03, 33],
            [365, 172, 0.03, 31],
          ],
          6.5,
        ) +
        stroke("M516 196H576M518 206H574", 4.4, BLOOD) +
        dots(
          [
            [216, 236],
            [240, 250],
            [266, 234],
            [288, 252],
            [78, 200],
            [442, 238],
            [466, 250],
            [484, 230],
          ],
          6.5,
          BONE,
        ) +
        ripples(
          [
            [40, 372, 5, 8],
            [236, 380, 6, 8],
            [440, 372, 5, 8],
          ],
          4.4,
          HIDE,
        ),
    )
  );
};

export const TECHS = {
  Earthenware: { seed: 115, draw: dryingBowls },
  "Bone Clay Cast": { seed: 116, draw: shinCast },
  Clay: { seed: 117, draw: treadingClay },
};
