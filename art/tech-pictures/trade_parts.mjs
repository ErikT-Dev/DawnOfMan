import { face } from "./figures.mjs";
import { COAL, CREAM, fill, oval, spray, stroke } from "./paint.mjs";
import { limbs, placed, within } from "./shapes.mjs";
import { inked, rimmed, rimmedLimbs } from "./small_parts.mjs";
import { bar } from "./workshop_parts.mjs";

const ROBE = "M-24-152C-36-104-46-50-48-6H48C44-60 38-110 26-150 12-164-12-164-24-152Z";
export const townsman = (x, y, size, look, colours) => {
  const { robe, trim = CREAM, skin = "#a85a30", light = "#f0b070", arms = [], cap = "" } = colours;
  const head = face({ ...colours, look: 1, skin, light, at: [6, -188], size: 0.95 });
  const arm = ([elbow, hand]) =>
    rimmed(
      [
        [...elbow, 17],
        [...hand, 15],
      ],
      skin,
    ) +
    rimmed(
      [
        [4, -132, 26],
        [...elbow, 25],
      ],
      robe,
    );
  return {
    paint: placed(
      x,
      y,
      size,
      0,
      oval(-16, -2, 20, 10, COAL) +
        oval(24, -2, 22, 10, COAL) +
        arms.slice(0, -1).map(arm).join("") +
        inked(ROBE, robe, spray(14, -110, 30, 60, light, 0.4), 8) +
        head.paint +
        cap +
        arms.slice(-1).map(arm).join(""),
      look,
    ),
    lines: placed(
      x,
      y,
      size,
      0,
      stroke("M-42-22Q0-14 42-22", 7, trim) + stroke("M-32-84Q0-76 34-84", 6, trim) + head.lines,
      look,
    ),
  };
};

const JAR = "M-24-96H24L17-70C62-50 64 8 34 58L17 92H-17L-34 58C-64 8-62-50-17-70Z";
export const jar = (x, y, size, colour, light, band = "", turn = 0) =>
  placed(
    x,
    y,
    size,
    turn,
    stroke("M-20-84C-70-92-70-40-46-34M20-84C70-92 70-40 46-34", 22, COAL) +
      stroke("M-20-84C-70-92-70-40-46-34M20-84C70-92 70-40 46-34", 11, colour) +
      inked(JAR, colour, band + spray(-20, -20, 22, 60, light, 0.8), 9),
  );

export const coin = (x, y, r, metal, light, stamp) =>
  oval(x, y, r + 6, r + 6, COAL) +
  oval(x, y, r, r, metal) +
  spray(x - r * 0.35, y - r * 0.4, r * 0.6, r * 0.6, light, 0.9) +
  stroke(
    `M${x - r * 0.84} ${y}a${r * 0.84} ${r * 0.84} 0 1 1 ${r * 1.68} 0a${r * 0.84} ${r * 0.84} 0 1 1 ${-r * 1.68} 0Z`,
    r * 0.06,
    COAL,
  ) +
  placed(x, y, r / 100, 0, stamp);

export const scales = (x, y, size, colour, tilt = 0, pan = COAL) => {
  const side = (to) => {
    const level = -120 + to * tilt;
    return (
      stroke(
        `M${to * 92} ${level}L${to * 92 - 36} ${level + 82}M${to * 92} ${level}L${to * 92 + 36} ${level + 82}`,
        9,
        colour,
      ) +
      inked(
        `M${to * 92 - 46} ${level + 82}H${to * 92 + 46}Q${to * 92} ${level + 126} ${to * 92 - 46} ${level + 82}Z`,
        colour,
        "",
        7,
        pan,
      )
    );
  };
  return placed(
    x,
    y,
    size,
    0,
    bar(0, 0, 0, -140, 13, colour, 8, pan) +
      bar(-92, -120 - tilt, 92, -120 + tilt, 11, colour, 8, pan) +
      bar(-36, 4, 36, 4, 14, colour, 8, pan) +
      side(-1) +
      side(1),
  );
};

export const sack = (x, y, size, colour, light, turn = 0) =>
  placed(
    x,
    y,
    size,
    turn,
    inked(
      "M-16-54-30-76H30L16-54C56-34 66 26 46 50 20 60-20 60-46 50-66 26-56-34-16-54Z",
      colour,
      spray(-14, -14, 30, 34, light, 0.8),
      9,
    ) + stroke("M-18-54H18", 8, COAL),
  );

export const sea = (y, water, crest) => ({
  paint: fill(`M-20 ${y}${"q20 -16 40 0".repeat(17)}V420H-20Z`, water),
  lines: stroke(
    Array.from({ length: Math.ceil((400 - y) / 26) }, (unused, row) =>
      Array.from(
        { length: 6 },
        (alsoUnused, k) =>
          `M${k * 112 + (row % 2) * 56 - 10} ${y + 20 + row * 26}q14 -11 28 0q14 11 28 0`,
      ).join(""),
    ).join(""),
    4.5,
    crest,
  ),
});

export const camel = (x, y, size, look, { coat, light, shade }) => {
  const parts = [
    [
      [-74, -14, 60],
      [-6, -18, 74],
      [58, -14, 58],
    ],
    [
      [-40, -36, 50],
      [-6, -78, 34],
      [26, -36, 50],
    ],
    [
      [-78, -4, 44],
      [-88, 56, 20],
      [-80, 122, 17],
    ],
    [
      [54, 0, 34],
      [50, 60, 19],
      [52, 122, 17],
    ],
    [
      [66, -14, 44],
      [106, 2, 32],
      [130, -44, 27],
      [134, -98, 27],
    ],
    [
      [134, -100, 32],
      [158, -96, 27],
      [180, -84, 22],
    ],
  ];
  return {
    paint: placed(
      x,
      y,
      size,
      0,
      rimmedLimbs(
        [
          [
            [-54, 4, 34],
            [-44, 60, 18],
            [-52, 122, 16],
          ],
          [
            [66, 4, 30],
            [82, 58, 18],
            [84, 122, 16],
          ],
          [
            [-102, -20, 10],
            [-116, 24, 12],
          ],
        ],
        shade,
      ) +
        rimmedLimbs(parts, coat, COAL, 9) +
        within(limbs(parts, COAL), spray(-10, -50, 110, 50, light, 0.8)) +
        rimmed(
          [
            [130, -112, 11],
            [120, -124, 9],
          ],
          shade,
          COAL,
          7,
        ),
      look,
    ),
    lines: placed(
      x,
      y,
      size,
      0,
      oval(152, -102, 6, 5, CREAM) +
        oval(153, -102, 3, 3, COAL) +
        stroke("M172-78 186-78", 4, COAL) +
        oval(184, -90, 3, 3, COAL),
      look,
    ),
  };
};
