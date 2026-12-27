import { face, painted, lined } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar, box, puffs } from "../workshop_parts.mjs";
import { townsman, coin, sack } from "../trade_parts.mjs";

const GOLD = "#f0b838";
const guardedChest = () => {
  const cup = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      inked(
        "M-34-44H34C34-8 18 2 8 6V26H26V38H-26V26H-8V6C-18 2-34-8-34-44Z",
        GOLD,
        spray(-12, -24, 14, 22, "#fffbe0", 0.95),
        9,
      ) + oval(0, -44, 34, 8, "#8a4a14"),
    );
  const ringAt = (x, y, r) =>
    stroke(
      `M${x - r} ${y}a${r} ${r * 0.8} 0 1 1 ${r * 2} 0a${r} ${r * 0.8} 0 1 1 ${-r * 2} 0Z`,
      15,
      COAL,
    ) +
    stroke(
      `M${x - r} ${y}a${r} ${r * 0.8} 0 1 1 ${r * 2} 0a${r} ${r * 0.8} 0 1 1 ${-r * 2} 0Z`,
      7,
      "#fbd868",
    );
  const guard = (x, look) =>
    townsman(x, 392, 1.16, look, {
      robe: "#1c5a68",
      trim: GOLD,
      skin: "#6a2c16",
      hair: "short",
      cap: inked("M-26-208C-24-250 38-250 36-206Z", "#b8c0cc", "", 8),
      arms: [
        [
          [-26, -100],
          [-34, -84],
        ],
      ],
    });
  const guards = [guard(74, 1), guard(526, -1)];
  return (
    spray(300, 190, 230, 190, "#ffe080", 0.95) +
    pigment(
      fill("M-10 374H612V420H-10Z", "#4a2412") +
        painted(guards) +
        [30, 570]
          .map(
            (x) =>
              bar(x, 400, x, 70, 11, "#d8a058") +
              inked(`M${x} 14 ${x + 17} 58 ${x} 78 ${x - 17} 58Z`, "#b8c0cc", "", 8),
          )
          .join("") +
        inked(
          "M164 156C160 60 200 40 300 40S440 60 436 156Z",
          "#7a2c14",
          stroke("M212 40V160M388 40V160", 17, GOLD) + spray(300, 80, 110, 30, "#e88a4c", 0.7),
          13,
        ) +
        fill("M172 156H428V226H172Z", "#2a0c06") +
        puffs(
          [
            [204, 206, 24],
            [248, 192, 26],
            [300, 184, 30],
            [352, 192, 26],
            [396, 206, 24],
          ],
          GOLD,
          COAL,
          5,
        ) +
        cup(238, 150, 0.9, -14) +
        cup(356, 146, 1, 12) +
        ringAt(296, 150, 22) +
        ringAt(406, 186, 17) +
        ringAt(192, 190, 17) +
        box(
          158,
          216,
          284,
          140,
          "#8a3418",
          stroke("M212 210V360M388 210V360", 18, GOLD) + spray(300, 250, 110, 40, "#e88a4c", 0.7),
          13,
        ) +
        box(274, 210, 52, 56, GOLD, "", 9) +
        oval(300, 232, 7, 7, COAL) +
        stroke("M300 236V250", 7, COAL) +
        cup(188, 372, 0.72, -80) +
        ringAt(256, 378, 16) +
        ringAt(306, 388, 14) +
        cup(410, 376, 0.7, 84) +
        puffs(
          [
            [340, 384, 10],
            [364, 390, 10],
            [232, 394, 9],
          ],
          GOLD,
          COAL,
          5,
        ),
    ) +
    fineLines(
      lined(guards) +
        dots(
          [
            [226, 184],
            [270, 176],
            [322, 170],
            [368, 184],
            [396, 200],
            [200, 202],
          ],
          6,
          "#fffbe0",
        ) +
        stroke("M300 14V-4M240 22 232 6M360 22 368 6", 6, "#fff0b0"),
    )
  );
};

const richOnSacks = () => {
  const lord = inPose("sitting", {
    at: [196, 156],
    size: 0.98,
    skin: "#a85a30",
    light: "#f8b880",
    hair: "short",
    pelt: "#7a2a80",
    mark: GOLD,
    arms: [
      [
        [50, -30],
        [96, -54],
      ],
      [
        [38, -20],
        [70, -2],
      ],
    ],
  });
  const heap = [
    [60, 336, 1],
    [148, 340, 1],
    [236, 340, 1],
    [320, 340, 0.96],
    [102, 262, 1],
    [192, 262, 1.04],
    [280, 268, 0.94],
    [150, 196, 0.8],
    [228, 198, 0.8],
  ];
  const bower = (x, robe) => {
    const head = face({
      at: [x - 60, 326],
      size: 0.62,
      look: -1,
      turn: -48,
      skin: "#a85a30",
      light: "#f8b880",
      hair: "short",
    });
    return {
      paint:
        rimmed(
          [
            [x - 30, 330, 16],
            [x - 70, 376, 14],
            [x - 88, 380, 12],
          ],
          "#a85a30",
          COAL,
          7,
        ) +
        inked(
          `M${x + 46} 392C${x + 60} 330 ${x + 30} 286 ${x - 10} 288 ${x - 44} 292 ${x - 52} 320 ${x - 34} 340 ${x - 10} 350 ${x - 14} 370 ${x - 16} 392Z`,
          robe,
          spray(x + 10, 310, 30, 24, "#ffffff", 0.4),
          9,
        ) +
        head.paint,
      lines: head.lines,
    };
  };
  const bowers = [bower(456, "#2c8a90"), bower(558, "#d8a03c")];
  const ship = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      bar(0, 20, 0, -58, 7, "#d8a058", 6) +
        inked("M-34-50H34Q44-22 34 6H-34Q-24-22-34-50Z", colour, "", 8) +
        inked("M-62 14C-40 24 40 24 62 10 54 46 30 50 0 50S-54 46-62 14Z", "#a8481c", "", 8),
    );
  return (
    spray(180, 150, 260, 190, "#f0b040", 0.75) +
    pigment(
      limb(
        [
          [360, 160, 5],
          [480, 164, 10],
          [612, 160, 5],
        ],
        "#2c8cb0",
      ) +
        ship(414, 106, 0.78, "#fbf2dc") +
        ship(538, 100, 0.92, "#d8381c") +
        fill("M340 142q16-10 32 0t32 0 32 0 32 0 32 0 32 0 32 0 32 0 32 0V166H340Z", "#2c8cb0") +
        fill("M-10 384H612V420H-10Z", "#2a1810") +
        heap
          .map(([x, y, size], k) =>
            sack(
              x,
              y,
              size * 1.02,
              ["#e8c890", "#d8b070", "#f0d8a8"][k % 3],
              "#fffaf0",
              (k % 3) * 6 - 6,
            ),
          )
          .join("") +
        inked("M172 80C130 110 116 180 128 206L196 190Z", "#7a2a80", "", 8) +
        lord.paint +
        inked("M194-8 206 14 220-6 232 14 246-4 242 24H196Z", GOLD, "", 6) +
        painted(bowers) +
        coin(296, 98, 18, GOLD, "#fffbe0", ""),
    ) +
    fineLines(
      lord.lines +
        lined(bowers) +
        [
          [60, 340],
          [236, 346],
          [102, 268],
          [280, 272],
          [320, 344],
        ]
          .map(([x, y]) =>
            stroke(
              `M${x - 24} ${y + 6}V${y + 24}M${x - 8} ${y + 10}V${y + 28}M${x + 8} ${y + 10}V${y + 28}M${x + 24} ${y + 6}V${y + 24}`,
              5,
              "#8a5a2c",
            ),
          )
          .join(""),
    )
  );
};

const owlAndBull = () => {
  const owl =
    inked(
      "M-44-40-50-66-22-54H22L50-66 44-40C56 0 44 50 0 62-44 50-56 0-44-40Z",
      "#c8d0dc",
      stroke("M-26 14Q0 28 26 14M-22 32Q0 44 22 32", 6, COAL),
      8,
    ) +
    oval(-20, -26, 17, 17, COAL) +
    oval(20, -26, 17, 17, COAL) +
    oval(-20, -26, 9, 9, "#ffffff") +
    oval(20, -26, 9, 9, "#ffffff") +
    fill("M-8-14H8L0 8Z", COAL);
  const bull =
    stroke("M-30-26C-70-26-70-60-54-74M30-26C70-26 70-60 54-74", 19, COAL) +
    stroke("M-30-26C-70-26-70-60-54-74M30-26C70-26 70-60 54-74", 8, "#fff0b0") +
    inked(
      "M-36-38C-20-50 20-50 36-38L60-26 40-12C36 16 26 34 24 50 12 64-12 64-24 50-26 34-36 16-40-12L-60-26Z",
      "#d8922c",
      "",
      8,
    ) +
    dots(
      [
        [-18, -8],
        [18, -8],
        [-9, 46],
        [9, 46],
      ],
      5.5,
      COAL,
    );
  const SILVER = "#a8b2c0";
  return (
    spray(300, 230, 330, 200, "#c87a40", 0.55) +
    pigment(
      coin(166, 220, 130, SILVER, "#ffffff", owl) +
        coin(436, 258, 130, GOLD, "#fffbe0", bull) +
        coin(292, 372, 30, GOLD, "#fffbe0", "") +
        coin(54, 374, 30, SILVER, "#ffffff", "") +
        coin(170, 382, 26, GOLD, "#fffbe0", "") +
        coin(566, 384, 24, SILVER, "#ffffff", "") +
        inked(
          "M312 88H352V142L332 156 312 142Z",
          "#5a606c",
          spray(324, 110, 10, 24, "#e8f0f8", 0.9),
          9,
        ) +
        bar(352, 48, 560, 30, 19, "#a8602c") +
        placed(
          332,
          46,
          1,
          -5,
          box(-34, -34, 68, 62, "#5a606c", spray(-10, -10, 20, 20, "#e8f0f8", 0.9), 10),
        ),
    ) +
    fineLines(stroke("M282 92 262 82M280 120 258 124M384 96 406 88", 8, "#c8501c"))
  );
};

export const TECHS = {
  Treasury: { seed: 380, draw: guardedChest },
  "Economic Power": { seed: 381, draw: richOnSacks },
  "Metal Coins": { seed: 382, draw: owlAndBull },
};
