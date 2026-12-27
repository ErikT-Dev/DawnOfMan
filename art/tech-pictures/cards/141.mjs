import { face } from "../figures.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { placed, around } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { ox } from "../beasts.mjs";
import { bar, box, puffs } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";
import { fighter } from "../realm_parts.mjs";

const BULL = { coat: "#f6ecd6", light: "#ffffff", shade: "#c8a888", horn: "#ffe9a8", reach: 1.35 };

const bullLeap = () => {
  const bull = ox(290, 296, 1.12, 1, {
    ...BULL,
    patches:
      oval(-40, -40, 38, 26, "#2a1c18") +
      oval(40, 4, 30, 24, "#2a1c18") +
      oval(-96, 0, 18, 22, "#2a1c18"),
  });
  const skin = "#d8843c";
  const catcher = fighter(64, 398, 0.86, 1, {
    tunic: "#2c8ab0",
    skin: "#8a4420",
    arms: [
      [
        [38, -168],
        [62, -206],
      ],
      [
        [34, -128],
        [76, -154],
      ],
    ],
  });
  const flyer = face({
    at: [262, 146],
    size: 0.72,
    turn: 158,
    look: -1,
    skin,
    light: "#f8c080",
    hair: "short",
  });
  const heads = Array.from({ length: 15 }, (unused, k) => [20 + k * 40, 14 + (k % 2) * 6]);
  const shirts = ["#d8a030", "#2c8ab0", "#e8dcc0", "#5a8a34"];
  return (
    spray(300, 190, 280, 170, "#ffd890", 0.9) +
    pigment(
      heads
        .map(
          ([x, y], k) =>
            oval(x, y + 30, 19, 20, COAL) +
            oval(x, y + 30, 15, 17, shirts[k % 4]) +
            oval(x, y, 13, 14, COAL) +
            oval(x, y + 3, 9, 9, "#a85a30"),
        )
        .join("") +
        box(-10, 42, 620, 14, "#c89050", "", 7) +
        bull.paint +
        rimmedLimbs(
          [
            [
              [306, 134, 25],
              [276, 172, 18],
              [272, 214, 15],
            ],
            [
              [306, 134, 25],
              [330, 172, 18],
              [326, 216, 15],
            ],
            [
              [302, 138, 40],
              [304, 112, 34],
              [326, 90, 38],
            ],
            [
              [326, 88, 32],
              [376, 82, 24],
              [424, 104, 16],
              [446, 118, 10],
            ],
            [
              [326, 92, 32],
              [366, 116, 24],
              [398, 158, 16],
              [416, 168, 10],
            ],
          ],
          skin,
          COAL,
          11,
        ) +
        bar(316, 104, 336, 88, 38, "#f0c030", 8) +
        flyer.paint +
        catcher.paint,
    ) +
    fineLines(
      bull.lines +
        flyer.lines +
        catcher.lines +
        stroke("M236 76C180 96 146 140 136 204M240 100C204 116 184 138 172 166", 5, "#fff0c8") +
        stroke("M0 402H600", 5, "#f0c890"),
    )
  );
};

const maypole = () => {
  const colours = ["#d8301c", "#2c8ab0", "#f0b820", "#4c9a3c", "#8a3a9a", "#f4ecd8"];
  const spots = [
    [130, 330, 0.58, 1],
    [212, 312, 0.5, 1],
    [470, 330, 0.58, -1],
    [60, 398, 0.72, 1],
    [540, 398, 0.72, -1],
    [396, 402, 0.76, -1],
  ];
  const dancers = spots.map(([x, y, size, look], k) =>
    townsman(x, y, size, look, {
      robe: colours[(k + 1) % 5],
      hair: k % 2 ? "bun" : "short",
      arms: [
        [
          [34, -148],
          [50, -186],
        ],
      ],
    }),
  );
  const ribbon = ([x, y, size, look], k, width, colour) => {
    const [toX, toY] = [x + 50 * size * look, y - 190 * size];
    return stroke(
      `M300 58Q${(300 + toX) / 2 + (toX - 300) * 0.18} ${70 + k * 6} ${toX} ${toY}`,
      width,
      colour,
    );
  };
  return (
    spray(300, 160, 300, 210, "#fff0c8", 0.95) +
    pigment(
      spots.map((spot, k) => ribbon(spot, k, 19, COAL) + ribbon(spot, k, 11, colours[k])).join("") +
        dancers
          .slice(0, 3)
          .map(({ paint }) => paint)
          .join("") +
        bar(300, 50, 300, 392, 20, "#f4ecd8", 12) +
        colours
          .slice(0, 4)
          .map((colour, k) => stroke(`M290 ${94 + k * 22}L310 ${82 + k * 22}`, 9, colour))
          .join("") +
        puffs(
          around(11, 300, 40, 46, 17).map(([x, y]) => [x, y, 11]),
          "#4c9a3c",
        ) +
        dots(around(6, 300, 40, 46, 17), 8, "#f8e060") +
        dots(around(6, 300, 40, 46, 17, 0.55, 6.83), 8, "#e8403c") +
        dancers
          .slice(3)
          .map(({ paint }) => paint)
          .join(""),
    ) +
    fineLines(dancers.map(({ lines }) => lines).join(""))
  );
};

const HEADS = [
  () =>
    inked(
      "M-26 26C-34-20-22-40 2-40 22-40 32-26 34-14L50 4 34 6C28 16 24 18 24 28Z",
      "#8a5a34",
      spray(0, 0, 20, 30, "#f0d0a0", 0.9),
      7,
    ) +
    fill("M34-14 52 4 34 8 26-2Z", "#f0c030") +
    oval(14, -12, 8, 7, CREAM) +
    oval(16, -12, 4, 4, COAL) +
    stroke("M14-4 10 16", 5, COAL),
  () =>
    inked(
      "M-24 28C-30 0-26-18-22-30L-24-76-4-38 6-74 16-30 56-8 54 6 26 10C22 16 22 20 22 28Z",
      "#3a3a44",
      spray(4, -20, 30, 24, "#8a90a8", 0.9),
      7,
      "#e8d0a0",
    ) + oval(12, -18, 6, 5, "#f8d860"),
  () =>
    stroke("M-26-24C-60-34-58-66-44-78M26-24C60-34 58-66 44-78", 19, COAL) +
    stroke("M-26-24C-60-34-58-66-44-78M26-24C60-34 58-66 44-78", 11, "#f4e8c8") +
    oval(0, -62, 27, 27, COAL) +
    oval(0, -62, 21, 21, "#e8401c") +
    inked(
      "M-28-34H28C30-8 20 6 18 26 8 34-8 34-18 26-20 6-30-8-28-34Z",
      "#f4ecdc",
      spray(0, 0, 24, 30, "#ffffff", 0.6),
      7,
    ) +
    oval(-14, -14, 5, 6, COAL) +
    oval(14, -14, 5, 6, COAL) +
    oval(0, 20, 14, 8, "#d88a78"),
  () =>
    puffs(
      around(10, 0, -10, 34, 34).map(([x, y]) => [x, y, 14]),
      "#a8501c",
    ) +
    oval(0, -8, 27, 28, "#f0b850") +
    oval(-11, -14, 5, 5, COAL) +
    oval(11, -14, 5, 5, COAL) +
    fill("M-7-4H7L0 6Z", COAL) +
    stroke("M0 4Q-6 14-14 8M0 4Q6 14 14 8", 4, COAL),
  () =>
    inked(
      "M24 28C32 0 28-34 4-40-10-44-22-30-28-24L-66-12-66 6-24 8C-20 14-22 20-22 28Z",
      "#4c9a4c",
      spray(0, -20, 30, 24, "#a8e088", 0.9),
      7,
    ) +
    stroke("M-62-2 -24 0", 4, COAL) +
    strokes(
      [0, 1, 2, 3].map((k) => [-58 + k * 10, -1, 4, 8]),
      4,
      CREAM,
    ) +
    oval(-10, -24, 7, 6, "#f8e060") +
    oval(-11, -24, 3, 5, COAL),
];
const fiveGods = () => {
  const robes = ["#2c8ab0", "#d8a030", "#c83020", "#5a8a34", "#8a3a8a"];
  const god = (k) => {
    const x = 72 + k * 114;
    return placed(
      x,
      0,
      1,
      0,
      box(-50, 150, 100, 200, "#c8943c", spray(0, 180, 50, 60, "#ffe8a0", 0.8), 9) +
        inked("M-38 168C-28 156 28 156 38 168L36 256H-36Z", "#a85a30", "", 8) +
        inked("M-40 232H40L44 340H-44Z", robes[k], spray(0, 260, 30, 40, "#ffffff", 0.35), 8) +
        stroke("M-38 316H38", 9, "#f8e0a0") +
        rimmedLimbs(
          [-1, 1].map((side) => [
            [side * 34, 176, 18],
            [side * 40, 216, 16],
            [side * 24, 246, 15],
          ]),
          "#a85a30",
        ) +
        oval(-20, 346, 17, 9, COAL) +
        oval(20, 346, 17, 9, COAL) +
        stroke("M-30 166Q0 196 30 166", 13, "#f8d860") +
        placed(0, 126, 1.12, 0, HEADS[k]()),
    );
  };
  const bowed = (x, look) =>
    placed(
      x,
      392,
      1,
      0,
      inked("M-34 10C-36-20-6-26 14-8L36 0 34 10Z", "#f0e0c0", "", 6) + oval(24, 0, 11, 10, COAL),
      look,
    );
  return (
    spray(300, 170, 380, 230, "#f0b050", 0.9) +
    pigment(
      box(-10, 352, 620, 18, "#8a6a4a", "", 8) +
        [0, 1, 2, 3, 4].map(god).join("") +
        [60, 170, 280].map((x) => bowed(x, 1)).join("") +
        [390, 500].map((x) => bowed(x, -1)).join(""),
    )
  );
};

export const TECHS = {
  Entertainment: { seed: 420, draw: bullLeap },
  Festivals: { seed: 421, draw: maypole },
  Polytheism: { seed: 422, draw: fiveGods },
};
