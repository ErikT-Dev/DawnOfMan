import { scallop } from "../crafts.mjs";
import { face, person } from "../figures.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, limbs, placed, around } from "../shapes.mjs";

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
  const blue = ["#e4f4f4", "#7ab8c8", "#2f6a80"];
  const violet = ["#f0dcf0", "#b080b8", "#5e3a6e"];
  const clear = ["#ffffff", "#d8d4cc", "#8a8480"];
  const pearl = scallop(408, 262, 1.12, 14, "#f4dce0", "#8a9ab0");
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
          spray(388, 236, 40, 26, "#ffffff", 0.9) +
            spray(436, 262, 40, 40, "#a8d0d4", 0.9) +
            spray(390, 282, 40, 24, "#e8a8c0", 0.9),
        ) +
        oval(424, 270, 11, 11, "#ffffff") +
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
        stroke("M470 122C462 136 446 146 430 154", 4, "#7ab8c8") +
        strokes(
          around(15, 256, 220, 168, 180, Math.PI * 1.04, Math.PI * 1.98).map(([x, y]) => [
            x,
            y,
            (x - 256) * 0.13,
            (y - 220) * 0.13,
          ]),
          5,
          "#f4dc90",
        ) +
        [
          [352, 60],
          [70, 226],
          [206, 116],
          [470, 216],
          [318, 210],
        ]
          .map(([x, y]) =>
            fill(
              `M${x} ${y - 15}L${x + 4} ${y - 4} ${x + 15} ${y} ${x + 4} ${y + 4} ${x} ${y + 15} ${x - 4} ${y + 4} ${x - 15} ${y} ${x - 4} ${y - 4}Z`,
              "#ffffff",
            ),
          )
          .join(""),
    )
  );
};

const hiddenWater = () => {
  const listener = person({
    size: 1.12,
    skin: "#5a1f10",
    light: "#c2562f",
    pelt: "#17100c",
    hair: "bun",
    turn: 82,
    look: 1,
    hip: [208, 172],
    chest: [328, 206],
    head: [398, 236],
    arms: [
      [
        [372, 190],
        [440, 252],
      ],
      [
        [326, 262],
        [380, 262],
      ],
    ],
    legs: [
      [
        [236, 252],
        [142, 256],
        [116, 260],
      ],
      [
        [214, 258],
        [116, 262],
        [88, 264],
      ],
    ],
    skirt: 0.7,
  });
  const elephant = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      fill(
        "M-40-10C-40-34 10-40 26-26 44-34 58-18 54-2L58 26 50 28 44 6C38 14 28 14 24 8L24 34H10V12H-18V34H-34V8Z",
        "#8a5a3c",
      ) + stroke("M44 6 58 10", 4, CREAM),
    );
  return (
    spray(320, 110, 320, 120, "#f8e8b8", 0.75) +
    `<g opacity=".85">${fineLines(elephant(480, 116, 0.95) + elephant(560, 124, 0.62) + elephant(400, 122, 0.55))}</g>` +
    hand(52, 56, 0.56, -10, "#8c2a17") +
    hand(124, 46, 0.48, 6, "#8c2a17") +
    pigment(
      fill("M0 268C120 262 200 274 320 268S520 264 600 270V408H0Z", "#8a4a24") +
        fill("M0 344C60 318 120 330 180 340S300 322 380 330 520 346 600 322V408H0Z", "#1c4a6a") +
        fill("M0 372C80 350 140 376 220 366S380 352 460 368 560 362 600 356V408H0Z", "#4a98b4") +
        limbs(
          [
            [
              [420, 336, 26],
              [424, 306, 13],
              [420, 284, 5],
            ],
            [
              [330, 334, 18],
              [334, 312, 8],
              [330, 298, 4],
            ],
            [
              [500, 338, 18],
              [498, 314, 8],
              [502, 300, 4],
            ],
          ],
          "#1c4a6a",
        ) +
        listener.paint,
    ) +
    fineLines(
      listener.lines +
        stroke(
          "M20 270 46 296 30 326M46 296 92 304 110 286M92 304 104 326M160 280 180 304 230 300 246 276M230 300 250 322M560 272 548 300 580 318M548 300 520 292M290 280 296 302 282 318",
          4.4,
          "#3a1a0c",
        ) +
        stroke(
          "M24 356Q44 346 64 356T104 356M150 384Q170 374 190 384T230 384M300 352Q320 342 340 352T380 352M440 390Q460 380 480 390T520 390M520 352Q536 344 552 352",
          4,
          "#d8f0f0",
        ) +
        stroke("M396 288Q418 300 440 288M384 302Q418 320 452 302", 4.4, CREAM),
    )
  );
};

export const TECHS = {
  Adornment: { seed: 106, draw: headdress },
  "Shiny Things": { seed: 107, draw: glitteringHeap },
  "Water Sense": { seed: 108, draw: hiddenWater },
};
