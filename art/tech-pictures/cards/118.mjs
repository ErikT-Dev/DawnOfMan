import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { placed, around } from "../shapes.mjs";
import { rimmed, inked, posed, STANDING } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { sea } from "../trade_parts.mjs";

const squareRigger = () => {
  const water = sea(316, "#1c6a78", "#a8e0e0");
  const dolphin = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      inked(
        "M-70 24C-50-30 10-44 44-16L72-4 46 6C20 16-20 4-48 30L-44 54-66 40-90 44Z",
        "#8ab0c8",
        spray(10, 6, 40, 14, "#ffffff", 0.9),
        8,
      ) + fill("M-6-26-20-54 16-30Z", COAL),
    );
  return (
    spray(260, 150, 330, 190, "#d88a3c", 0.75) +
    pigment(
      bar(252, 290, 252, 26, 15, "#c88a48") +
        inked(
          "M112 62H396C420 116 420 178 392 236H108C134 180 134 116 112 62Z",
          "#f6ead0",
          spray(340, 150, 60, 90, "#c8a878", 0.6),
          10,
        ) +
        oval(258, 150, 46, 46, "#c8301c") +
        stroke(
          around(12, 258, 150, 60, 60)
            .map(([x, y]) => `M${x} ${y}L${258 + (x - 258) * 1.24} ${150 + (y - 150) * 1.24}`)
            .join(""),
          10,
          "#c8301c",
        ) +
        bar(92, 58, 416, 58, 13, "#c88a48") +
        water.paint +
        dolphin(524, 292, 0.86, -16) +
        dolphin(560, 372, 0.6, 6) +
        inked(
          "M34 214C66 256 110 274 170 278H346C398 274 424 230 416 138 420 104 470 96 482 130 456 126 450 144 456 176 462 280 430 344 364 352H146C84 346 44 296 34 214Z",
          "#8a3a1c",
          spray(220, 290, 160, 30, "#e88a4c", 0.8),
          11,
        ) +
        bar(98, 250, 34, 392, 14, "#e0b070"),
    ) +
    fineLines(
      water.lines +
        stroke("M64 262C100 304 130 310 170 312H356C400 306 430 270 438 200", 6, "#fbe0a8") +
        dots(
          [
            [170, 296],
            [210, 296],
            [250, 296],
            [290, 296],
            [330, 296],
          ],
          7,
          "#fbe0a8",
        ) +
        stroke("M118 236 80 256M388 236 420 210M252 30 96 246", 4, "#f0dcb0") +
        oval(258, 150, 20, 20, "#f6ead0"),
    )
  );
};

const hullOnStocks = () => {
  const keel = [
    [56, 112, 18],
    [84, 220, 24],
    [150, 300, 28],
    [300, 326, 30],
    [450, 300, 28],
    [516, 220, 24],
    [544, 96, 18],
  ];
  const ribs = [
    [118, 262, 96, 128],
    [160, 300, 142, 126],
    [206, 314, 194, 124],
    [254, 320, 248, 122],
    [300, 322, 300, 122],
    [346, 320, 352, 122],
    [394, 314, 406, 124],
    [440, 300, 458, 126],
    [482, 262, 504, 128],
  ];
  const joiner = (x, y, look, colour) =>
    posed({
      at: [x, y],
      size: 1.15,
      look,
      ...STANDING,
      arms: [
        [
          [16, -20],
          [28, -34],
        ],
        [
          [14, -14],
          [30, -24],
        ],
      ],
      skin: "#7a3a20",
      pelt: colour,
    }) +
    placed(
      x + 32 * look,
      y - 40,
      1,
      0,
      bar(0, 14, 0, -26, 6, "#5a2a18", 3) + bar(0, -26, 18, -22, 9, "#4a5058", 3),
      look,
    );
  return (
    spray(300, 230, 300, 170, "#fff6e0", 0.7) +
    pigment(
      fill("M-10 382C120 372 480 372 610 382V420H-10Z", "#8a6a48") +
        [130, 230, 370, 470]
          .map(
            (x) =>
              bar(x - 26, 392, x, 312, 14, "#5a3420") + bar(x + 26, 392, x, 312, 14, "#5a3420"),
          )
          .join("") +
        ribs
          .map(([x, y, toX, toY]) =>
            rimmed(
              [
                [x, y, 17],
                [(x + toX) / 2 + (toX - x) * 0.7, (y + toY) / 2, 16],
                [toX, toY, 13],
              ],
              "#d89a50",
              COAL,
              8,
            ),
          )
          .join("") +
        rimmed(keel, "#a85a28", COAL, 10) +
        rimmed(
          [
            [78, 196, 15],
            [146, 262, 18],
            [300, 288, 18],
            [454, 262, 18],
            [522, 196, 15],
          ],
          "#c87a38",
          COAL,
          7,
        ) +
        rimmed(
          [
            [60, 136, 11],
            [160, 168, 12],
            [300, 178, 12],
            [440, 168, 12],
            [540, 130, 11],
          ],
          "#e8b468",
          COAL,
          7,
        ) +
        joiner(40, 340, 1, "#c8301c") +
        joiner(564, 340, -1, "#1c6a78") +
        joiner(300, 128, 1, "#c8301c") +
        box(262, 366, 76, 16, "#d89a50", "", 6) +
        box(272, 350, 60, 16, "#e8b468", "", 6),
    ) +
    fineLines(
      dots(
        ribs.map(([x, y]) => [x, y + 2]),
        5,
        "#fbe8c0",
      ) + stroke("M110 266Q200 306 300 310T490 262", 4, "#7a3a18"),
    )
  );
};

const swollenSail = () => {
  const outline =
    "M96 44C240 60 380 58 512 34 566 120 566 220 488 306 360 336 210 334 72 300 140 220 144 124 96 44Z";
  const stripe = (from, to) =>
    `M${from} 20C${from + 74} 120 ${from + 66} 220 ${from - 22} 350H${to - 22}C${to + 66} 220 ${to + 74} 120 ${to} 20Z`;
  const water = sea(366, "#1c6a78", "#a8e0e0");
  const gull = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      stroke("M-34-12Q-14-26 0 0 14-26 34-12", 16, COAL) +
        stroke("M-34-12Q-14-26 0 0 14-26 34-12", 9, "#ffffff"),
    );
  return (
    spray(300, 190, 330, 210, "#5a3018", 0.75) +
    pigment(
      water.paint +
        bar(300, 390, 300, 10, 20, "#7a4420") +
        inked(
          outline,
          "#fbf2dc",
          [96, 214, 332, 450].map((x) => fill(stripe(x, x + 58), "#c8281c")).join("") +
            spray(470, 180, 90, 150, "#4a1810", 0.7) +
            spray(220, 150, 110, 110, "#ffffff", 0.6),
          12,
        ) +
        bar(74, 42, 534, 28, 17, "#8a5028") +
        inked("M120 366C200 384 400 384 500 358L486 414H140Z", "#6a2e18", "", 9) +
        posed({
          at: [86, 206],
          size: 1.4,
          look: -1,
          chest: [8, -28],
          head: [14, -48],
          arms: [
            [
              [20, -44],
              [22, -64],
            ],
            [
              [16, -30],
              [22, -46],
            ],
          ],
          legs: [
            [
              [16, 8],
              [14, 30],
            ],
            [
              [4, 20],
              [18, 42],
            ],
          ],
          skin: "#6a2c16",
          pelt: "#1c6a78",
        }) +
        gull(38, 84, 0.8) +
        gull(566, 90, 0.6),
    ) +
    fineLines(
      water.lines +
        stroke("M534 30 532 360M74 302 132 372M488 306 500 366M74 44 30 380", 5, "#2a120a") +
        stroke("M150 72 146 92M260 78V98M370 76V96M470 64 476 84", 5, "#6a3a1c"),
    )
  );
};

export const TECHS = {
  Sailboat: { seed: 353, draw: squareRigger },
  Shipyard: { seed: 354, draw: hullOnStocks },
  Sail: { seed: 355, draw: swollenSail },
};
