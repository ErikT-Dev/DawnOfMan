import { blaze } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, pigment, COAL, CREAM, strokes, fineLines } from "../paint.mjs";
import { within, placed } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";
import { bar, box, sparks } from "../workshop_parts.mjs";
import { jar } from "../trade_parts.mjs";
import { fighter } from "../realm_parts.mjs";

const BOTTLE = "M-22-170H22L18-112C22-84 72-70 74-16L58 150H-58L-74-16C-72-70-22-84-18-112Z";
const greyBottles = () => {
  const bottle = (x, y, size, colour, light, marks) =>
    placed(
      x,
      y,
      size,
      0,
      inked(
        BOTTLE,
        colour,
        spray(-34, 10, 34, 120, light, 0.95) + spray(50, 60, 30, 110, "#20242c", 0.6) + marks,
        11,
      ) +
        box(-29, -176, 58, 17, colour, "", 8) +
        stroke("M20-128C74-130 70-76 48-66", 21, COAL) +
        stroke("M20-128C74-130 70-76 48-66", 11, colour),
    );
  return (
    spray(300, 230, 280, 190, "#fffaf0", 0.9) +
    pigment(
      oval(300, 374, 250, 18, "#8a7460") +
        bottle(
          200,
          218,
          1.02,
          "#8a929c",
          "#f0f4f8",
          stroke("M-80-26H80M-80 28H80", 7, "#2a3a6a") +
            stroke("M-78 18-60-14-42 18-24-14-6 18 12-14 30 18 48-14 66 18 84-14", 8, "#2a3a6a"),
        ) +
        bottle(
          400,
          236,
          0.9,
          "#5c6874",
          "#c8d4dc",
          stroke("M-80-30H80M-80 34H80", 7, "#e8e4d8") +
            [-54, -18, 18, 54]
              .map((x) => stroke(`M${x - 13} 2a13 13 0 1 1 26 0a13 13 0 1 1-26 0`, 7, "#e8e4d8"))
              .join(""),
        ) +
        bar(200, 40, 200, 22, 24, "#b8783c") +
        placed(508, 360, 1, 70, inked("M-14-24H14L10 20H-10Z", "#b8783c", "", 7)),
    ) +
    fineLines(
      strokes(
        [
          [492, 110, 30, -18],
          [500, 138, 38, -4],
          [492, 166, 30, 12],
        ],
        6,
        "#6a5a4a",
      ),
    )
  );
};

const domedKiln = () => {
  const dome = "M262 78H338V104C440 122 484 220 488 386H112C116 220 160 122 262 104Z";
  const bricks = Array.from({ length: 9 }, (unused, row) => {
    const y = 100 + row * 32;
    return (
      `M100 ${y}H500` +
      Array.from(
        { length: 9 },
        (alsoUnused, k) => `M${110 + k * 48 + (row % 2) * 24} ${y}v32`,
      ).join("")
    );
  }).join("");
  const pot = (x, y, size, colour) =>
    jar(x, y, size, colour, "#ffe0b0", stroke("M-60 0H60", 12, CREAM));
  return (
    spray(300, 60, 130, 90, "#f8e0b0", 0.8) +
    pigment(
      [
        [300, 46, 24],
        [330, 22, 30],
        [372, 6, 34],
      ]
        .map(([x, y, r]) => oval(x, y, r, r * 0.8, "#4a3a34"))
        .join("") +
        fill("M-10 380H612V420H-10Z", "#5a2a18") +
        inked(dome, "#e8c080", spray(230, 180, 120, 110, "#fff4d0", 0.9), 14) +
        within(fill(dome, COAL), stroke(bricks, 5, "#8a5428")) +
        inked(
          "M222 386V320C222 226 378 226 378 320V386Z",
          "#3a1008",
          spray(300, 370, 90, 110, "#ff7a1c", 1),
          16,
        ) +
        blaze(268, 386, 0.72) +
        blaze(334, 386, 0.76) +
        blaze(300, 390, 1) +
        [190, 300, 410]
          .map(
            (x) =>
              oval(x, 176 + Math.abs(x - 300) * 0.24, 17, 15, COAL) +
              oval(x, 178 + Math.abs(x - 300) * 0.24, 11, 9, "#ff9a2c"),
          )
          .join("") +
        pot(48, 340, 0.56, "#b8481c") +
        pot(52, 236, 0.5, "#2c7a9a") +
        [
          [522, 382],
          [558, 382],
          [540, 352],
          [576, 352],
          [558, 322],
        ]
          .map(
            ([x, y]) =>
              oval(x, y, 21, 18, COAL) +
              oval(x, y, 16, 13, "#c8884a") +
              oval(x, y, 7, 6, "#8a5428"),
          )
          .join(""),
    ) +
    fineLines(sparks(5, 14, 300, 66, 80, 46))
  );
};

const firedInPit = () => {
  const pot = (x, y, size, turn, colour) =>
    placed(
      x,
      y,
      size,
      turn,
      inked(
        "M-30-52H30L24-34C56-20 56 30 26 48H-26C-56 30-56-20-24-34Z",
        colour,
        spray(-12, -10, 24, 34, "#ffd080", 0.9) + stroke("M-60 4H60", 9, "#5a1c0c"),
        9,
      ),
    );
  const stirrer = fighter(522, 226, 0.88, -1, {
    tunic: "#2c6a8a",
    arms: [
      [
        [34, -112],
        [66, -104],
      ],
      [
        [26, -100],
        [48, -84],
      ],
    ],
  });
  return (
    spray(250, 170, 260, 180, "#7a2a10", 0.85) +
    pigment(
      [100, 170, 240, 310, 380]
        .map((x, k) => blaze(x, 226 + (k % 2) * 10, 1.1 + (k % 3) * 0.32))
        .join("") +
        inked(
          "M-20 226H60C90 330 150 372 240 372S390 330 420 226H620V430H-20Z",
          "#6a3a1e",
          spray(240, 380, 260, 60, "#a86a3a", 0.8),
          13,
        ) +
        fill("M66 232C94 326 152 364 240 364S386 326 414 232Z", "#3a1208") +
        spray(240, 290, 170, 90, "#ff7a1c", 1) +
        pot(160, 284, 0.94, -8, "#d8642c") +
        pot(322, 284, 0.94, 10, "#c84c20") +
        pot(240, 300, 1.12, 0, "#e87a34") +
        [
          [80, 238, 190, 212],
          [150, 206, 270, 240],
          [220, 238, 330, 206],
          [300, 214, 402, 240],
          [110, 214, 220, 226],
        ]
          .map(([x, y, toX, toY]) => bar(x, y, toX, toY, 9, "#8a5428", 7))
          .join("") +
        [140, 200, 280, 340].map((x) => blaze(x, 246, 0.62)).join("") +
        bar(504, 124, 330, 226, 9, "#d8a060", 7) +
        stirrer.paint +
        inked("M470 300 500 284 520 304 496 322Z", "#d8642c", "", 7) +
        inked("M540 344 572 336 566 366Z", "#c84c20", "", 7) +
        inked("M24 306 54 296 48 330 28 332Z", "#d8642c", "", 7),
    ) +
    fineLines(stirrer.lines + sparks(9, 22, 250, 110, 200, 90, "#fff0a0"))
  );
};

export const TECHS = {
  Stoneware: { seed: 423, draw: greyBottles },
  Kiln: { seed: 424, draw: domedKiln },
  "Pit-Kiln": { seed: 425, draw: firedInPit },
};
