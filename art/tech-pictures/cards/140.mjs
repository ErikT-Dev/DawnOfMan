import { hide } from "../camp_parts.mjs";
import { grip } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import { H, stroke, fill, spray, oval, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { shape, limb, placed, around } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";

const warGame = () => {
  const corner = (column, row) => {
    const part = row / 6;
    const half = 178 + part * 112;
    return [300 - half + (column / 8) * half * 2, 150 + part * part * 60 + part * 170];
  };
  const squares = Array.from({ length: 48 }, (unused, k) => [k % 8, Math.floor(k / 8)])
    .filter(([column, row]) => (column + row) % 2 === 0)
    .map(([column, row]) => [
      corner(column, row),
      corner(column + 1, row),
      corner(column + 1, row + 1),
      corner(column, row + 1),
    ])
    .map((corners) => fill(`M${corners.map((spot) => spot.join(" ")).join("L")}Z`, "#8a3c1c"))
    .join("");
  const edge = [corner(0, 0), corner(8, 0), corner(8, 6), corner(0, 6)]
    .map((spot) => spot.join(" "))
    .join("L");
  const piece = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      inked(
        "M-24 4C-24-8-14-12-12-26L-9-50H9L12-26C14-12 24-8 24 4 10 12-10 12-24 4Z",
        colour,
        spray(-5, -30, 8, 24, light, 0.9),
        8,
      ) +
        oval(0, -60, 19, 19, COAL) +
        oval(0, -60, 14, 14, colour) +
        inked("M-16-66C-14-88 14-88 16-66Z", light, "", 6),
    );
  const front = (row, offset) =>
    [0, 1, 2, 3, 4, 5, 6, 7].map((column) => {
      const [x, y] = corner(column + 0.5, row + 0.6);
      return [x + offset, y];
    });
  const mover = grip({
    at: [330, 92],
    size: 0.8,
    turn: -18,
    flip: -1,
    skin: "#7a3a20",
    elbow: [-260, 30],
  });
  return (
    spray(300, 220, 310, 200, "#ffe0a8", 0.7) +
    pigment(
      fill(`M${edge}Z`, COAL, `stroke="${COAL}" stroke-width="34" stroke-linejoin="round"`) +
        fill(`M${edge}Z`, "#f0c880", `stroke="#c88a40" stroke-width="18" stroke-linejoin="round"`) +
        squares +
        front(0, 0)
          .map(([x, y]) => piece(x, y, 0.62, "#2c4a7a", "#a8d0f0"))
          .join("") +
        front(1.1, 0)
          .filter((unused, k) => k % 3 === 1)
          .map(([x, y]) => piece(x, y, 0.7, "#2c4a7a", "#a8d0f0"))
          .join("") +
        front(3.9, 0)
          .filter((unused, k) => k % 3 === 0)
          .map(([x, y]) => piece(x, y, 0.94, "#fbf0d8", "#ffffff"))
          .join("") +
        front(5, 0)
          .map(([x, y]) => piece(x, y, 1.05, "#fbf0d8", "#ffffff"))
          .join("") +
        piece(322, 176, 1.05, "#fbf0d8", "#ffffff") +
        mover.paint,
    ) +
    fineLines(mover.lines)
  );
};

const hideMap = () => {
  const hill = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      inked("M-34 16Q-26-30 0-32T34 16Z", "#6a9a3c", spray(-8, -14, 14, 14, "#d8f090", 0.8), 7),
    );
  const river = (points, width, colour) =>
    limb(
      points.map(([x, y, part]) => [x, y, part * width]),
      colour,
    );
  const main = [
    [150, 116, 0.7],
    [220, 176, 0.9],
    [300, 180, 1],
    [360, 240, 1.1],
    [450, 300, 1.3],
  ];
  const branch = [
    [330, 88, 0.6],
    [340, 130, 0.7],
    [304, 180, 0.8],
  ];
  const walker = townsman(546, 398, 0.86, -1, {
    robe: "#2c5a8a",
    trim: "#fbe0a0",
    hair: "short",
    arms: [
      [
        [30, -122],
        [66, -136],
      ],
    ],
  });
  return (
    spray(280, 210, 310, 210, "#6a3a14", 0.75) +
    pigment(
      hide(282, 206, 1.98, 78, COAL, `stroke="${COAL}" stroke-width="8"`) +
        hide(282, 206, 1.98, 78, "#f4d0a0") +
        spray(290, 200, 200, 120, "#fffaf0", 0.8) +
        river(main, 24, "#14486a") +
        river(branch, 24, "#14486a") +
        river(main, 14, "#48a8d8") +
        river(branch, 14, "#48a8d8") +
        [
          [178, 216, 1],
          [226, 236, 1.15],
          [172, 262, 1.1],
          [420, 156, 1],
          [466, 178, 1.1],
          [418, 206, 0.9],
        ]
          .map((spot) => hill(...spot))
          .join("") +
        [
          [260, 118],
          [290, 262],
          [380, 124],
        ]
          .map(
            ([x, y]) =>
              box(x - 12, y - 6, 24, 19, "#fbf0d8", "", 6) +
              inked(`M${x - 18} ${y - 6} ${x} ${y - 25} ${x + 18} ${y - 6}Z`, "#d8301c", "", 6),
          )
          .join("") +
        stroke("M336 284 364 312M364 284 336 312", 11, "#d8301c") +
        stone(66, 92, 27, 22, "#4a4440", "#c8c0b8") +
        stone(86, 336, 28, 23, "#4a4440", "#c8c0b8") +
        stone(502, 84, 27, 22, "#4a4440", "#c8c0b8") +
        walker.paint,
    ) +
    fineLines(walker.lines)
  );
};

const scrapedSkin = () => {
  const [x, y] = [370, 200];
  const ties = around(14, x, y, 168, 168);
  const skin = shape(
    around(28, x, y, 1, 1).map(([atX, atY], k) => [
      x + (atX - x) * (k % 2 === 0 ? 138 : 120),
      y + (atY - y) * (k % 2 === 0 ? 138 : 120),
    ]),
  );
  const ring = (width, colour) =>
    stroke(`M${x - 172} ${y}a172 172 0 1 1 344 0a172 172 0 1 1-344 0Z`, width, colour);
  const holder = grip({ at: [192, 304], size: 0.88, turn: 56, skin: "#a85a30", elbow: [-170, 90] });
  return (
    spray(x, y, 270, 220, "#e8a050", 0.75) +
    pigment(
      strokes(
        ties.map(([toX, toY]) => [
          x + (toX - x) * 0.78,
          y + (toY - y) * 0.78,
          (toX - x) * 0.22,
          (toY - y) * 0.22,
        ]),
        8,
        "#f0c878",
      ) +
        ring(34, COAL) +
        ring(22, "#a8602c") +
        ring(6, "#e8a868") +
        ties
          .map(([atX, atY]) =>
            bar(
              x + (atX - x) * 0.95,
              y + (atY - y) * 0.95,
              x + (atX - x) * 1.09,
              y + (atY - y) * 1.09,
              9,
              "#f0c878",
              6,
            ),
          )
          .join("") +
        inked(
          skin,
          "#fff8e4",
          fill(
            `M${x - 150} ${y + 40}C${x - 40} ${y - 10} ${x + 40} ${y + 80} ${x + 150} ${y + 20}V${y + 160}H${x - 150}Z`,
            "#d8a878",
          ) + spray(x - 20, y - 60, 90, 60, "#ffffff", 0.9),
          9,
        ) +
        strokes(tufts(8, 22, x - 84, y + 60, 170, 56, 6, 14), 6, "#8a5028") +
        placed(
          322,
          232,
          1.45,
          14,
          inked(
            "M-70-24C-40 34 40 34 70-24 40 2-40 2-70-24Z",
            "#b8c8d8",
            spray(0, 10, 50, 10, "#ffffff", 0.8),
            9,
          ),
        ) +
        bar(300, 252, 196, 300, 19, "#6a3418") +
        holder.paint +
        placed(
          84,
          88,
          1,
          -20,
          bar(-52, 0, 52, 0, 46, "#fff4d8", 10) +
            oval(54, 0, 15, 25, COAL) +
            oval(54, 0, 10, 19, "#d8b888") +
            oval(54, 0, 4, 9, "#6a4020") +
            bar(-8, -20, -8, 20, 8, "#d8301c", 0),
        ),
    ) +
    fineLines(holder.lines)
  );
};

export const TECHS = {
  Strategies: { seed: 419, draw: warGame },
  Mapping: { seed: 420, draw: hideMap },
  Parchment: { seed: 421, draw: scrapedSkin },
};
