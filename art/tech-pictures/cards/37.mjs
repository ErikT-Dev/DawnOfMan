import { scallop } from "../crafts.mjs";
import { face } from "../figures.mjs";
import { fur, tufts } from "../fur.mjs";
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
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bandsOn, bulk, patch, ripples } from "../patches.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const headdress = () => {
  const woman = face({
    at: [300, 266],
    size: 2.05,
    isFront: true,
    skin: "#c86a34",
    light: "#f8b070",
    hair: "long",
  });
  const plume = (x, y, turn, long, colour, tip) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [0, 0, 7],
          [0, -long * 0.55, 27],
          [0, -long, 8],
        ],
        colour,
      ) +
        limb(
          [
            [0, -long * 0.72, 23],
            [0, -long, 8],
          ],
          tip,
        ) +
        stroke(`M0 0V${-long * 0.9}`, 2.6, COAL),
    );
  const cone = (x, y) =>
    placed(
      x,
      y,
      1,
      0,
      fill("M0-22C16-12 20 8 12 22H-12C-20 8-16-12 0-22Z", "#a4682c") +
        stroke("M-13 0 0 8 13 0M-14 12 0 20 14 12M-8-10 0-4 8-10", 3.4, "#3a1a0c"),
    );
  return (
    spray(300, 200, 280, 230, "#f0b060", 0.6) +
    hand(56, 70, 0.6, -10, "#d8a060") +
    hand(544, 70, 0.6, 10, "#d8a060") +
    pigment(
      fill("M96 408C120 356 220 344 300 344S480 356 504 408Z", "#c86a34") +
        limb(
          [
            [300, 320, 62],
            [300, 370, 74],
          ],
          "#a44e22",
        ) +
        plume(258, 66, -34, 104, CREAM, COAL) +
        plume(342, 66, 34, 104, CREAM, COAL) +
        plume(282, 44, -12, 74, "#e8b040", "#a41e10") +
        plume(320, 44, 14, 74, "#e8b040", "#a41e10") +
        woman.paint +
        fill(
          "M222 232C214 150 232 70 262 36H338C368 70 386 150 378 232 340 204 260 204 222 232Z",
          COAL,
        ) +
        fill("M228 200C270 180 330 180 372 200L374 224C330 202 270 202 226 224Z", "#e8b040") +
        fill("M234 140C270 126 330 126 366 140L370 160C330 146 270 146 230 160Z", CREAM) +
        fill("M246 84C270 74 330 74 354 84L360 102C330 90 270 90 240 102Z", "#e8b040") +
        cone(262, 178) +
        cone(300, 172) +
        cone(338, 178) +
        cone(276, 118) +
        cone(324, 118) +
        limbs(
          [
            [
              [236, 306, 7],
              [230, 330, 7],
            ],
            [
              [364, 306, 7],
              [370, 330, 7],
            ],
          ],
          "#e8b040",
        ) +
        oval(230, 346, 17, 21, CREAM) +
        oval(370, 346, 17, 21, CREAM),
    ) +
    fineLines(
      woman.lines +
        dots(
          [
            [230, 346],
            [370, 346],
          ],
          6,
          "#a41e10",
        ) +
        dots(
          [
            [262, 210],
            [281, 204],
            [300, 202],
            [319, 204],
            [338, 210],
          ],
          5,
          "#a41e10",
        ) +
        dots(
          [
            [248, 148],
            [274, 141],
            [300, 138],
            [326, 141],
            [352, 148],
          ],
          5,
          "#a41e10",
        ) +
        dots(
          [
            [270, 236],
            [285, 231],
            [300, 229],
            [315, 231],
            [330, 236],
          ],
          4.4,
          CREAM,
        ) +
        dots(around(13, 300, 340, 92, 40, 0.1, Math.PI), 7, CREAM) +
        dots(around(15, 300, 344, 130, 58, 0.1, Math.PI), 6.4, "#e8b040"),
    )
  );
};

const glitteringHeap = () => {
  const crystal = (x, y, size, turn, light, middle, dark) =>
    placed(
      x,
      y,
      size,
      turn,
      fill("M-26 60V-34L0-76 26-34V60Z", dark) +
        fill("M-26 60V-34L0-76-6-24V60Z", light) +
        fill("M-6 60V-24L0-76 12-28V60Z", middle),
    );
  const blue = [CHALK, STRAW, CLAY];
  const violet = [OCHRE, RUST, BLOOD];
  const clear = [CHALK, BONE, "#8a7a6c"];
  const pearl = scallop(408, 262, 1.12, 14, CREAM, CLAY);
  return (
    spray(280, 210, 320, 200, "#d8a860", 0.6) +
    hand(50, 350, 0.5, -10, "#c2562f") +
    pigment(
      crystal(120, 268, 1.05, -38, ...violet) +
        crystal(330, 170, 1.3, 16, ...violet) +
        crystal(180, 210, 1.4, -18, ...blue) +
        crystal(256, 166, 1.75, -2, ...clear) +
        crystal(96, 330, 0.9, -58, ...clear) +
        crystal(214, 290, 1.25, -8, ...violet) +
        crystal(302, 278, 1.2, 12, ...blue) +
        crystal(156, 324, 1, -26, ...blue) +
        fill("M50 392C90 348 160 340 250 344S420 340 510 392Z", "#2a1a14") +
        pearl.paint +
        shaded(
          oval(408, 252, 56, 48, "#fbf2ea"),
          spray(388, 236, 40, 26, CHALK, 0.9) +
            spray(436, 262, 40, 40, "#b8743e", 0.7) +
            spray(390, 282, 40, 24, "#c2562f", 0.6),
        ) +
        oval(424, 270, 11, 11, CHALK) +
        fill(
          "M464 118C470 82 500 70 520 84L546 92 522 100C520 130 500 150 474 156L404 188 394 176 448 144Z",
          COAL,
        ) +
        fill("M478 150C500 146 518 128 518 108 500 112 484 126 478 150Z", CREAM) +
        stroke("M484 152 488 178M496 146 502 172", 5, COAL),
    ) +
    fineLines(
      pearl.lines +
        dots([[512, 92]], 3.4, CREAM) +
        stroke("M470 122C462 136 446 146 430 154", 4, CREAM) +
        strokes(
          around(15, 256, 220, 168, 180, Math.PI * 1.04, Math.PI * 1.98).map(([x, y]) => [
            x,
            y,
            (x - 256) * 0.13,
            (y - 220) * 0.13,
          ]),
          5,
          STRAW,
        ) +
        [
          [352, 60],
          [70, 226],
          [206, 116],
          [470, 216],
          [318, 210],
        ]
          .map(([x, y]) =>
            fill(`M${x} ${y - 14}L${x + 9} ${y} ${x} ${y + 14} ${x - 9} ${y}Z`, CHALK),
          )
          .join(""),
    )
  );
};

const hiddenWater = () => {
  const body = [
    [
      [126, 186, 78],
      [206, 178, 78],
      [292, 206, 74],
    ],
    [
      [296, 208, 42],
      [352, 224, 38],
    ],
    [
      [122, 190, 74],
      [204, 238, 44],
      [96, 256, 26],
      [52, 254, 18],
    ],
    [
      [286, 214, 40],
      [326, 256, 26],
      [376, 262, 17],
    ],
  ];
  const farArm = [
    [
      [300, 194, 32],
      [370, 156, 24],
      [434, 176, 18],
    ],
    [
      [434, 176, 16],
      [446, 198, 11],
    ],
  ];
  const cloth = limb(
    [
      [104, 190, 84],
      [172, 182, 84],
    ],
    RED_OCHRE,
  );
  const head = face({
    at: [404, 222],
    size: 1.55,
    turn: 84,
    isFront: true,
    skin: "#4a2010",
    light: "#a4562c",
    hair: "bun",
  });
  const elephant = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      fill(
        "M-40-10C-40-34 10-40 26-26 44-34 58-18 54-2L58 26 50 28 44 6C38 14 28 14 24 8L24 34H10V12H-18V34H-34V8Z",
        HIDE,
      ) + stroke("M44 6 58 10", 4, CREAM),
    );
  return (
    spray(320, 110, 320, 130, "#f0d8a0", 0.65) +
    `<g opacity=".75">${fineLines(elephant(500, 70, 1) + elephant(424, 80, 0.6) + elephant(574, 84, 0.46))}</g>` +
    hand(52, 56, 0.56, -10, BLOOD) +
    pigment(
      patch(
        "M0 266C120 260 200 272 320 266S520 262 600 268V408H0Z",
        CLAY,
        spray(300, 266, 330, 22, STRAW, 0.8),
      ) +
        patch(
          "M0 330C60 316 120 330 180 334S300 318 380 326 520 338 600 322V408H0Z",
          "#5a1f12",
          spray(300, 410, 330, 60, COAL, 0.9),
        ) +
        limbs(
          [
            [
              [420, 334, 34],
              [416, 306, 16],
              [410, 282, 5],
            ],
            [
              [366, 334, 22],
              [370, 312, 9],
              [368, 298, 4],
            ],
            [
              [474, 334, 22],
              [468, 314, 9],
              [470, 300, 4],
            ],
          ],
          "#5a1f12",
        ) +
        ripples(
          [
            [-10, 350, 23, 10],
            [-24, 374, 24, 10],
            [-10, 396, 23, 10],
          ],
          7,
          CREAM,
        ) +
        limbs(farArm, "#4a2010") +
        bulk(body, COAL, { light: "#6a3018", shade: COAL }) +
        cloth +
        head.paint,
    ) +
    fineLines(
      head.lines +
        within(cloth, fur(5, 40, 50, 130, 180, 110, -11, 5, 3.4, [COAL, OCHRE])) +
        bandsOn(
          [
            [236, 184, 1.8, 28],
            [252, 188, 1.8, 28],
            [268, 194, 1.8, 28],
            [140, 250, 1.5, 13],
            [124, 253, 1.5, 13],
            [392, 162, 1.8, 9],
            [404, 166, 1.8, 9],
          ],
          5.4,
        ) +
        dots(
          [
            [352, 200],
            [346, 212],
            [344, 225],
            [348, 238],
          ],
          5,
          CREAM,
        ) +
        stroke(
          "M20 272 46 292 30 318M46 292 92 302 110 284M160 280 180 302 230 298 246 278M230 298 250 316M560 272 548 296 580 314M548 296 520 290M290 282 296 300 282 316",
          5,
          SOOT,
        ) +
        stroke(
          "M484 214Q500 234 490 256M508 202Q530 230 516 258M532 190Q562 226 544 262",
          6,
          BLOOD,
        ) +
        dots(
          Array.from({ length: 11 }, (unused, k) => [120 + k * 15, 40 + (k % 2) * 10]),
          3.4,
          BLOOD,
        ) +
        strokes(tufts(9, 26, 10, 266, 580, 5, 2, -11), 3, HIDE),
    )
  );
};

export const TECHS = {
  Adornment: { seed: 106, draw: headdress },
  "Shiny Things": { seed: 107, draw: glitteringHeap },
  "Water Sense": { seed: 108, draw: hiddenWater },
};
