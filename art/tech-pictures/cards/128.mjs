import { pointsAlong } from "../crafts.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { townsman, scales, camel } from "../trade_parts.mjs";

const GOLD = "#f0b838";
const pathWeb = () => {
  const town = (x, y, size, roof) =>
    placed(
      x,
      y,
      size,
      0,
      [
        [-34, 0],
        [34, 0],
        [0, -20],
      ]
        .map(
          ([dx, dy]) =>
            box(dx - 20, dy - 14, 40, 36, "#fbf0d8", "", 8) +
            inked(`M${dx - 28} ${dy - 12} ${dx} ${dy - 44} ${dx + 28} ${dy - 12}Z`, roof, "", 8),
        )
        .join(""),
    );
  const paths = [
    [
      [300, 214],
      [220, 150],
      [120, 84],
    ],
    [
      [300, 214],
      [370, 130],
      [480, 76],
    ],
    [
      [300, 214],
      [200, 250],
      [92, 318],
    ],
    [
      [300, 214],
      [400, 240],
      [500, 320],
    ],
    [
      [120, 84],
      [290, 40],
      [480, 76],
    ],
    [
      [120, 84],
      [60, 200],
      [92, 318],
    ],
    [
      [92, 318],
      [290, 380],
      [500, 320],
    ],
    [
      [480, 76],
      [548, 200],
      [500, 320],
    ],
  ];
  const steps = paths.flatMap((path) => pointsAlong(path));
  const beast = camel(300, 306, 0.56, 1, { coat: "#f0dcb0", light: "#ffffff", shade: "#c8a468" });
  return (
    pigment(
      inked(
        "M14 20C200 6 400 10 588 18L590 390C400 402 200 398 12 392Z",
        "#f8e4b4",
        spray(300, 200, 280, 180, "#fffaf0", 0.6) +
          fill("M430 420C420 350 470 380 520 366 570 350 560 270 620 250V420Z", "#2c8cb0"),
        11,
      ) +
        [
          [186, 152],
          [150, 170],
          [222, 174],
        ]
          .map(([x, y]) =>
            inked(
              `M${x - 34} ${y + 30} ${x} ${y - 28} ${x + 34} ${y + 30}Z`,
              "#8a5a3c",
              fill(`M${x - 14} ${y - 4} ${x} ${y - 30} ${x + 14} ${y - 4}Z`, "#ffffff"),
              7,
            ),
          )
          .join("") +
        dots(steps, 8.5, COAL) +
        dots(steps, 5.5, "#e8301c") +
        town(120, 76, 0.86, "#2c8a90") +
        town(480, 70, 0.86, "#d8901c") +
        town(92, 324, 0.86, "#7a3a80") +
        town(486, 306, 0.86, "#4a8a38") +
        town(300, 212, 1.3, "#d8301c") +
        beast.paint +
        inked("M276 262H316V292H276Z", "#2c8a90", "", 6) +
        placed(
          556,
          346,
          0.5,
          0,
          bar(0, 20, 0, -58, 8, "#8a5028", 6) +
            inked("M-34-50H34Q46-22 34 6H-34Q-24-22-34-50Z", "#ffffff", "", 10) +
            inked("M-62 14C-40 24 40 24 62 10 54 46 30 50 0 50S-54 46-62 14Z", "#a8481c", "", 10),
        ),
    ) + fineLines(beast.lines)
  );
};

const countingTable = () => {
  const banker = townsman(330, 352, 1.36, -1, {
    robe: "#1c5a68",
    trim: GOLD,
    skin: "#a85a30",
    light: "#f8b880",
    hair: "short",
    cap: inked("M-34-200C-30-246 40-250 40-204 20-214-14-214-34-200Z", "#d8301c", "", 8),
    arms: [
      [
        [36, -104],
        [76, -98],
      ],
      [
        [34, -90],
        [84, -78],
      ],
    ],
  });
  const debtor = townsman(66, 392, 0.98, 1, {
    robe: "#a87a50",
    trim: "#6a4020",
    skin: "#a85a30",
    light: "#f8b880",
    hair: "long",
    arms: [
      [
        [26, -96],
        [42, -74],
      ],
      [
        [24, -90],
        [48, -66],
      ],
    ],
  });
  const stack = (x, y, count) =>
    Array.from(
      { length: count },
      (unused, k) =>
        oval(x, y - k * 13, 31, 13, COAL) +
        oval(x, y - k * 13 - 2, 26, 9, k === count - 1 ? "#fbe08c" : GOLD),
    ).join("");
  return (
    spray(330, 160, 280, 190, "#f0a840", 0.85) +
    pigment(
      box(
        462,
        20,
        126,
        150,
        "#7a4420",
        stroke("M462 52H588M462 84H588M462 116H588M462 146H588", 7, "#3a1a0c"),
        11,
      ) + banker.paint,
    ) +
    fineLines(banker.lines) +
    pigment(
      fill("M-10 386H612V420H-10Z", "#2a1810") +
        debtor.paint +
        box(154, 268, 440, 36, "#a8602c", spray(360, 276, 200, 14, "#ffc890", 0.7), 11) +
        box(
          182,
          304,
          384,
          94,
          "#6a2c16",
          stroke("M280 304V400M376 304V400M472 304V400", 7, "#3a120a"),
          11,
        ) +
        scales(470, 266, 0.86, "#f0d070", -10) +
        stack(204, 262, 3) +
        stack(268, 262, 6) +
        stack(332, 262, 2) +
        stack(236, 268, 1),
    ) +
    fineLines(
      debtor.lines +
        dots(
          [
            [232, 350],
            [328, 350],
            [424, 350],
            [518, 350],
          ],
          7,
          GOLD,
        ),
    )
  );
};

const traderAndCamel = () => {
  const trader = townsman(92, 398, 1.12, -1, {
    robe: "#2c8a90",
    trim: "#fbe0a0",
    skin: "#e0a060",
    light: "#fff0c8",
    hair: "short",
    cap: inked("M-34-198C-36-244 44-248 42-200 20-212-12-212-34-198Z", "#fbf2dc", "", 8),
    arms: [
      [
        [-34, -110],
        [-62, -122],
      ],
      [
        [36, -106],
        [66, -138],
      ],
    ],
  });
  const beast = camel(382, 236, 1.24, -1, { coat: "#f0d098", light: "#fffaf0", shade: "#b88448" });
  const rug = (x, y, colour, mark) =>
    bar(x - 62, y, x + 62, y, 34, colour, 9) +
    oval(x + 64, y, 17, 20, COAL) +
    oval(x + 64, y, 12, 15, mark) +
    stroke(
      `M${x - 40} ${y - 15}V${y + 15}M${x - 22} ${y - 15}V${y + 15}M${x + 20} ${y - 15}V${y + 15}M${x + 38} ${y - 15}V${y + 15}`,
      6,
      mark,
    );
  const dog = [
    [
      [-34, 0, 26],
      [0, 0, 28],
      [28, -2, 28],
    ],
    [
      [-34, 6, 13],
      [-36, 34, 9],
    ],
    [
      [26, 6, 13],
      [26, 34, 9],
    ],
    [
      [34, -10, 22],
      [52, -20, 18],
      [64, -14, 11],
    ],
    [
      [-44, -4, 9],
      [-58, -22, 7],
    ],
  ];
  return (
    spray(360, 200, 290, 200, "#e88a4c", 0.55) +
    pigment(
      fill("M-10 386H612V420H-10Z", "#4a1a10") +
        beast.paint +
        inked(
          "M316 170H462L474 290H304Z",
          "#d8301c",
          stroke("M300 262H480M300 278H480", 7, "#fbe08c") +
            spray(380, 200, 60, 40, "#ff9a70", 0.6),
          10,
        ) +
        rug(390, 176, "#7a3a90", "#fbe08c") +
        rug(384, 136, "#2c7ab0", "#fbf2dc") +
        rug(392, 96, "#d8a02c", "#8a2a14") +
        bar(340, 78, 330, 196, 7, "#fbf2dc", 5) +
        bar(442, 78, 452, 196, 7, "#fbf2dc", 5) +
        trader.paint +
        stroke("M160 256Q160 200 172 156", 11, "#fbf2dc") +
        inked("M236 236C222 240 222 262 216 270H258C252 262 252 240 236 236Z", GOLD, "", 8) +
        oval(237, 276, 6, 6, COAL) +
        placed(222, 366, 0.72, 0, rimmedLimbs(dog, "#fbf2dc", COAL, 9), -1),
    ) +
    fineLines(beast.lines + trader.lines + oval(186, 352, 3, 3, COAL))
  );
};

export const TECHS = {
  "Trade Routes": { seed: 383, draw: pathWeb },
  "Merchant Bank": { seed: 384, draw: countingTable },
  Merchant: { seed: 385, draw: traderAndCamel },
};
