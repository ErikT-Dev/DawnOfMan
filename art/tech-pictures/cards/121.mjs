import { painted, lined } from "../figures.mjs";
import { H, stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { line, placed, around } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { townsman, jar, sack } from "../trade_parts.mjs";

const wedge = (x, y, turn, size = 1) =>
  placed(x, y, size, turn, fill("M-9-12H9L3 2 1 26H-1L-3 2Z", "#3a160a"));
const pressedTablet = () => {
  const rows = [0, 1, 2, 3].flatMap((row) =>
    Array.from({ length: 5 - (row > 1 ? row - 1 : 0) }, (unused, k) => [
      96 + k * 58,
      92 + row * 72,
      (k * 3 + row) % 4,
    ]),
  );
  const sign = ([x, y, kind]) =>
    [
      wedge(x - 10, y, 0) + wedge(x + 12, y, 0),
      wedge(x, y - 8, 90) + wedge(x, y + 12, 90) + wedge(x + 16, y, 0),
      wedge(x - 8, y - 6, -40) + wedge(x + 10, y - 6, 40),
      wedge(x - 14, y, 0, 0.9) + wedge(x + 2, y, 0, 0.9) + wedge(x + 18, y, 0, 0.9),
    ][kind];
  return (
    spray(260, 210, 330, 230, "#4a2410", 0.9) +
    pigment(
      inked(
        "M52 44C140 28 320 28 390 44 402 140 402 270 390 370 300 388 140 388 52 370 38 270 38 140 52 44Z",
        "#d87a48",
        spray(150, 120, 140, 110, "#ffd8a8", 0.85),
        13,
      ) +
        stroke("M62 134H380M60 206H382M62 278H380", 5, "#a84c24") +
        rows.map(sign).join("") +
        rimmed(
          [
            [640, 330, 92],
            [560, 268, 78],
            [492, 214, 62],
          ],
          "#6a2c16",
          COAL,
          9,
        ) +
        rimmedLimbs(
          [
            [
              [500, 240, 30],
              [452, 246, 25],
              [416, 236, 20],
            ],
            [
              [500, 220, 30],
              [446, 222, 25],
              [408, 212, 20],
            ],
          ],
          "#6a2c16",
          COAL,
          9,
        ) +
        rimmed(
          [
            [566, 40, 17],
            [340, 312, 15],
          ],
          "#f4d880",
          COAL,
          9,
        ) +
        rimmedLimbs(
          [
            [
              [504, 196, 32],
              [456, 176, 27],
              [426, 194, 21],
            ],
          ],
          "#6a2c16",
          COAL,
          9,
        ) +
        spray(530, 220, 50, 40, "#e08848", 0.7),
    ) +
    fineLines(
      stroke("M560 296 596 254M576 308 612 266M512 116 526 128M480 156 494 168", 6, "#fbe8c0") +
        stroke("M424 192 420 200", 5, "#fbe0b0"),
    )
  );
};

const signDisc = () => {
  const signs = [
    stroke("M-14 0Q0-14 14 0 0 14-14 0ZM14 0 24-9V9Z", 5, COAL),
    fill("M-22 2C-14-10 0-10 4-4L16-14 14 2C8 14-12 14-22 2Z", COAL) + stroke("M-6 10V20", 4, COAL),
    stroke("M-16 18V-2L0-18 16-2V18Z", 6, COAL),
    oval(0, -14, 6, 6, COAL) + stroke("M0-6V6L-9 20M0 6 9 20M-13-2H13", 6, COAL),
    oval(0, 0, 8, 8, COAL) +
      stroke(
        "M0-20V-14M0 14V20M-20 0H-14M14 0H20M-14-14-10-10M14-14 10-10M-14 14-10 10M14 14 10 10",
        5,
        COAL,
      ),
    stroke("M-20-6Q-10-16 0-6T20-6M-20 8Q-10-2 0 8T20 8", 6, COAL),
    stroke("M0 20V-18M0-4-14-16M0-4 14-16M0 8-14-4M0 8 14-4", 5, COAL),
    stroke("M-14-18C-22 2 22 2 14-18M0-4V20", 6, COAL),
  ];
  const outer = around(14, 300, 204, 146, 146, 0.1).map(([x, y], k) =>
    placed(x, y, 1.14, 0, signs[k % 8]),
  );
  const inner = around(7, 300, 204, 78, 78, 0.5).map(([x, y], k) =>
    placed(x, y, 1, 0, signs[(k * 3 + 2) % 8]),
  );
  const spiral = Array.from({ length: 40 }, (unused, k) => [
    300 + Math.cos(k * 0.42) * (30 + k * 3.9),
    204 + Math.sin(k * 0.42) * (30 + k * 3.9),
  ]);
  return (
    spray(300, 204, 300, 220, "#c86a2c", 0.6) +
    pigment(
      oval(300, 204, 200, 196, COAL) +
        oval(300, 204, 190, 186, "#eab45c") +
        spray(230, 130, 120, 100, "#fff0c0", 0.9) +
        stroke(line(spiral), 7, "#a8401c"),
    ) +
    fineLines(
      outer.join("") +
        inner.join("") +
        placed(300, 204, 1.1, 0, oval(0, 0, 15, 9, COAL) + oval(0, 0, 6, 6, "#eab45c")) +
        dots(around(16, 300, 204, 246, 226), 6, "#eab45c"),
    )
  );
};

const officeQueue = () => {
  const skin = "#7a3a20";
  const load = (x, y, kind) =>
    kind === 0
      ? jar(x, y, 0.44, "#c8502c", "#f8b080")
      : kind === 1
        ? sack(x, y + 6, 0.62, "#e8c890", "#fffaf0")
        : box(
            x - 34,
            y - 14,
            68,
            46,
            "#a86a34",
            stroke(`M${x - 34} ${y + 8}H${x + 34}`, 6, "#5a2e10"),
            8,
          );
  const bearer = (x, robe, kind) => {
    const figure = townsman(x, 388, 0.94, -1, {
      robe,
      skin,
      hair: "short",
      arms: [
        [
          [34, -168],
          [28, -226],
        ],
        [
          [34, -160],
          [8, -224],
        ],
      ],
    });
    return { paint: load(x - 6, 142, kind) + figure.paint, lines: figure.lines };
  };
  const queue = [bearer(560, "#2c7a80", 2), bearer(456, "#d8a03c", 1), bearer(352, "#b8381c", 0)];
  const official = townsman(108, 372, 1.18, 1, {
    robe: "#5a2a5a",
    trim: "#f0c040",
    skin,
    hair: "bun",
    arms: [
      [
        [50, -110],
        [96, -112],
      ],
      [
        [48, -96],
        [92, -100],
      ],
    ],
  });
  return (
    spray(300, 190, 320, 200, "#fff4dc", 0.8) +
    pigment(fill("M-10 384H612V420H-10Z", "#8a6a4a") + painted(queue) + official.paint) +
    fineLines(official.lines) +
    pigment(
      box(60, 262, 218, 22, "#c87a38", "", 9) +
        bar(84, 284, 84, 392, 17, "#c87a38") +
        bar(254, 284, 254, 392, 17, "#c87a38") +
        box(206, 222, 50, 36, "#e8a870", stroke("M214 234H248M214 246H248", 5, "#6a2a14"), 7) +
        jar(130, 338, 0.46, "#c8502c", "#f8b080") +
        jar(186, 338, 0.46, "#c8502c", "#f8b080"),
    ) +
    fineLines(lined(queue) + bar(228, 228, 250, 176, 5, "#2a120a", 0))
  );
};

export const TECHS = {
  Writing: { seed: 362, draw: pressedTablet },
  "Symbol System": { seed: 363, draw: signDisc },
  Administration: { seed: 364, draw: officeQueue },
};
