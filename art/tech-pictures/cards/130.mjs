import { hut } from "../camp_parts.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { bar } from "../workshop_parts.mjs";
import { helmet, fighter, roundShield, spearAt } from "../realm_parts.mjs";

const giantShadow = () => {
  const cowering = (x, look, colour) =>
    placed(
      x,
      392,
      0.92,
      0,
      inked("M-44 6C-52-34-30-66 2-64 26-62 32-34 30-20L38 8Z", colour, "", 9) +
        oval(24, -58, 22, 21, COAL) +
        oval(30, -52, 15, 15, "#d8905a") +
        rimmed(
          [
            [-2, -46, 16],
            [26, -86, 14],
            [48, -66, 12],
          ],
          "#d8905a",
          COAL,
          7,
        ),
      look,
    );
  const fist =
    limb(
      [
        [366, 170, 84],
        [452, 150, 62],
        [462, 84, 50],
      ],
      COAL,
    ) + oval(462, 58, 45, 42, COAL);
  return (
    spray(300, 190, 330, 260, "#ff7a1c", 1) +
    spray(300, 130, 240, 180, "#ffd040", 0.95) +
    pigment(
      fill("M206 420C214 330 184 230 204 172Q300 120 396 172C416 230 386 330 394 420Z", COAL) +
        limb(
          [
            [220, 178, 84],
            [128, 226, 64],
            [132, 314, 50],
          ],
          COAL,
        ) +
        fist +
        oval(300, 86, 52, 60, COAL) +
        strokes(
          [
            [262, 60, -26, -10],
            [272, 42, -20, -24],
            [290, 32, -8, -26],
            [312, 32, 10, -26],
            [330, 44, 22, -22],
            [340, 62, 26, -8],
          ],
          15,
          COAL,
        ) +
        fill("M264 84 292 96 290 106 268 102ZM336 84 308 96 310 106 332 102Z", "#ff4a1c") +
        fill("M272 124Q300 112 328 124L320 134 310 124 300 134 290 124 280 134Z", "#ff4a1c"),
    ) +
    fineLines(
      stroke("M430 44Q462 30 494 46M436 64V82M454 64V86M472 64V84M488 62V78", 6, "#ff9a3c"),
    ) +
    pigment(
      hut(52, 330, 1.25, "#5a2814", "#c86a30") +
        hut(556, 330, 1.25, "#5a2814", "#c86a30") +
        blaze(48, 288, 0.95) +
        blaze(560, 288, 0.95) +
        cowering(130, 1, "#fbf0d8") +
        cowering(224, 1, "#e8b840") +
        cowering(384, -1, "#58b0b8") +
        cowering(478, -1, "#fbf0d8"),
    )
  );
};

const RED_SIDE = {
  tunic: "#d8301c",
  trim: "#fbe0a0",
  skin: "#7a3a20",
  hair: "short",
  cap: helmet("#f0b838", "#fbf0d8"),
};
const BLUE_SIDE = {
  tunic: "#2c6ab0",
  trim: "#fbf0d8",
  skin: "#e0a060",
  hair: "short",
  cap: helmet("#b8c4d0", "#1c2c50"),
};
const clash = () => {
  const thrust = (colours, shieldColour, boss) => ({
    ...colours,
    held: spearAt(-46, -84, 96, -186),
    arms: [
      [
        [16, -110],
        [34, -142],
      ],
    ],
    shield: roundShield(8, -88, 33, shieldColour, boss),
  });
  const red = thrust(RED_SIDE, "#fbf0d8", "#d8301c");
  const blue = thrust(BLUE_SIDE, "#f0c040", "#2c6ab0");
  const armies = [
    fighter(62, 356, 0.86, 1, red),
    fighter(538, 356, 0.86, -1, blue),
    fighter(136, 372, 0.92, 1, red),
    fighter(464, 372, 0.92, -1, blue),
    fighter(216, 392, 1, 1, red),
    fighter(384, 392, 1, -1, blue),
  ];
  const arrow = (x, y, turn, colour) =>
    placed(
      x,
      y,
      1.35,
      turn,
      bar(-40, 0, 30, 0, 5, "#fbf0d8", 6) +
        fill("M26-10 50 0 26 10Z", COAL) +
        fill("M-48-10-30 0-48 10-34 10-20 0-34-10Z", colour, `stroke="${COAL}" stroke-width="3"`),
    );
  const banner = (x, colour, mark) =>
    bar(x, 250, x, 24, 9, "#5a2c14", 6) +
    inked(`M${x - 34} 30H${x + 34}V112L${x} 92 ${x - 34} 112Z`, colour, mark, 8);
  return (
    spray(300, 200, 320, 200, "#ffe0a8", 0.7) +
    pigment(
      banner(40, "#d8301c", oval(40, 62, 15, 15, "#fbe0a0")) +
        banner(560, "#2c6ab0", fill("M560 44 576 72H544Z", "#fbf0d8")) +
        [
          [140, 46, 24, "#d8301c"],
          [228, 34, 14, "#d8301c"],
          [196, 92, 28, "#d8301c"],
          [276, 82, 30, "#d8301c"],
          [454, 44, 156, "#2c6ab0"],
          [366, 32, 166, "#2c6ab0"],
          [410, 92, 152, "#2c6ab0"],
          [336, 110, 150, "#2c6ab0"],
        ]
          .map((args) => arrow(...args))
          .join("") +
        fill("M-10 384H612V420H-10Z", "#5a2c18"),
    ) +
    armies.map(({ paint, lines }) => pigment(paint) + fineLines(lines)).join("")
  );
};

const marchingColumn = () => {
  const men = [0, 1, 2, 3, 4].map((k) =>
    fighter(64 + k * 118, 384, 1.24, 1, {
      tunic: "#8a1c1c",
      trim: "#f0c040",
      skin: "#a85a30",
      hair: "short",
      cap: helmet("#d8dce0", "#d8301c"),
      held: spearAt(34, -30, 34, -252, "#e8eef4", "#5a2c14"),
      arms: [
        [
          [18, -106],
          [36, -112],
        ],
      ],
      shield: roundShield(0, -106, 34, "#1c6a80", "#f8e4b0"),
    }),
  );
  return (
    spray(300, 220, 330, 200, "#fff4d0", 0.8) +
    pigment(fill("M-10 376H612V420H-10Z", "#8a5a2c")) +
    men.map(({ paint, lines }) => pigment(paint) + fineLines(lines)).join("") +
    pigment(
      [20, 140, 262, 380, 500, 590]
        .map((x, k) => oval(x, 396, 34, 10 + (k % 2) * 4, "#e8c88c"))
        .join(""),
    )
  );
};

export const TECHS = {
  "Terror Power": { seed: 389, draw: giantShadow },
  Warfare: { seed: 390, draw: clash },
  Soldiers: { seed: 391, draw: marchingColumn },
};
