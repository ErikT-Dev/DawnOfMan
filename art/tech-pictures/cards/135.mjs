import { tufts } from "../fur.mjs";
import { stroke, fill, spray, oval, pigment, strokes, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { bar } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";
import { helmet, GALLOP, rider, spearAt } from "../realm_parts.mjs";

const handedRoll = () => {
  const giver = rider(
    156,
    276,
    0.98,
    1,
    { coat: "#fbf0d8", light: "#ffffff", shade: "#c8b898", mane: "#6a4a30", long: 10, ...GALLOP },
    {
      robe: "#2c8a90",
      trim: "#f0b838",
      skin: "#e0a060",
      hair: "short",
      bend: 12,
      arms: [
        [
          [40, -76],
          [92, -92],
        ],
      ],
    },
  );
  const taker = rider(
    440,
    226,
    0.98,
    1,
    { coat: "#f0b040", light: "#fff0a8", shade: "#a86a1c", mane: "#2a120a", long: 10, ...GALLOP },
    {
      robe: "#fbf0d8",
      trim: "#2c8a90",
      skin: "#e0a060",
      hair: "short",
      arms: [
        [
          [-40, -62],
          [-88, -44],
        ],
      ],
    },
  );
  return (
    spray(300, 200, 320, 200, "#f09050", 0.55) +
    pigment(
      fill("M-10 376 612 330V420H-10Z", "#4a180e") +
        strokes(
          [
            [18, 180, -50, 8],
            [30, 226, -60, 8],
            [280, 300, -60, 9],
            [296, 338, -70, 10],
          ],
          9,
          "#f8d8a0",
        ),
    ) +
    pigment(taker.paint) +
    fineLines(taker.lines) +
    pigment(giver.paint) +
    fineLines(giver.lines) +
    pigment(
      placed(
        300,
        128,
        1,
        -16,
        bar(-46, 0, 46, 0, 30, "#fff8e0", 10) +
          oval(-48, 0, 8, 14, "#c8a878") +
          oval(48, 0, 8, 14, "#c8a878") +
          fill("M-10-17H10V17H-10Z", "#d8301c") +
          oval(0, 0, 11, 11, "#d8301c") +
          oval(0, 0, 5, 5, "#fbe08c"),
      ),
    )
  );
};

const lanceLine = () => {
  const coats = [
    { coat: "#d8883c", light: "#ffd890", shade: "#8a4a1c" },
    { coat: "#fffaf0", light: "#ffffff", shade: "#b8a890", mane: "#6a5a4a" },
    { coat: "#8a3c1c", light: "#e8905a", shade: "#4a1c0c" },
  ];
  const men = coats.map((coat, k) =>
    rider(
      436 - k * 134,
      224 + k * 30,
      1.06,
      1,
      { ...coat, long: 10, ...GALLOP },
      {
        robe: "#1c4a8a",
        trim: "#f0c040",
        skin: "#a85a30",
        hair: "short",
        cap: helmet("#f0b838", "#d8301c"),
        bend: 8,
        held: spearAt(-70, -22, 214, -96, "#c8d4e0", "#7a4420"),
        arms: [
          [
            [18, -36],
            [48, -52],
          ],
        ],
      },
    ),
  );
  return (
    spray(300, 200, 320, 200, "#fff6e0", 0.6) +
    pigment(fill("M-10 366H612V420H-10Z", "#6a8a34")) +
    men.map(({ paint, lines }) => pigment(paint) + fineLines(lines)).join("") +
    pigment(strokes(tufts(9, 60, -6, 398, 612, 14, 5, -30), 6, "#3c5a1c"))
  );
};

const firstRide = () => {
  const trot = {
    near: [
      [
        [-76, -4, 48],
        [-104, 46, 21],
        [-126, 92, 16],
      ],
      [
        [48, 2, 38],
        [86, 34, 19],
        [74, 80, 16],
      ],
    ],
    far: [
      [
        [-56, 6, 30],
        [-36, 50, 17],
        [-42, 100, 15],
      ],
      [
        [54, 4, 28],
        [50, 52, 16],
        [44, 104, 15],
      ],
    ],
  };
  const ride = rider(
    322,
    256,
    1.32,
    1,
    {
      coat: "#3a1c14",
      light: "#a85a3c",
      shade: "#1c0c08",
      mane: "#fff0d0",
      long: 10,
      patches: oval(-60, -30, 34, 24, "#fff4e0") + oval(20, -6, 24, 28, "#fff4e0"),
      ...trot,
    },
    {
      robe: "#c8641c",
      trim: "#fbe08c",
      skin: "#d88a50",
      hair: "long",
      bend: 24,
      arms: [
        [
          [28, -46],
          [54, -22],
        ],
        [
          [24, -40],
          [50, -14],
        ],
      ],
    },
  );
  const friend = (x, robe, hair) =>
    townsman(x, 396, 0.7, 1, {
      robe,
      hair,
      arms: [
        [
          [30, -150],
          [38, -206],
        ],
        [
          [-30, -146],
          [-40, -200],
        ],
      ],
    });
  const friends = [friend(48, "#2c8a90", "bun"), friend(116, "#a82c50", "short")];
  return (
    spray(330, 210, 280, 200, "#fff8d8", 0.9) +
    pigment(
      fill("M-10 390H612V420H-10Z", "#7a5a2c") +
        friends.map(({ paint }) => paint).join("") +
        ride.paint,
    ) +
    fineLines(ride.lines + friends.map(({ lines }) => lines).join("")) +
    pigment(stroke("M508 180 468 206", 7, "#e8b050"))
  );
};

export const TECHS = {
  "Horse Messenger": { seed: 404, draw: handedRoll },
  Cavalry: { seed: 405, draw: lanceLine },
  "Horseback Riding": { seed: 406, draw: firstRide },
};
