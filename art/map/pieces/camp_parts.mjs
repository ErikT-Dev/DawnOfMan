import { closed, colour, SOOT } from "../paint/brush.mjs";

const MEAT = [134, 56, 36];
const GLOW_REACH = 135;
const STONE = [92, 84, 76];
const FLAMES = [
  { half: 9, height: 32, rgb: [196, 74, 26] },
  { half: 6, height: 23, rgb: [236, 140, 44] },
  { half: 3, height: 13, rgb: [252, 214, 120] },
];

const firelight = ({ layers }, x, y) => {
  const { glow } = layers;
  const middle = y - 8;
  const light = glow.createRadialGradient(x, middle, 0, x, middle, GLOW_REACH);
  light.addColorStop(0, "rgba(255,255,255,1)");
  light.addColorStop(0.35, "rgba(255,255,255,.42)");
  light.addColorStop(1, "rgba(255,255,255,0)");
  glow.fillStyle = light;
  glow.fillRect(x - GLOW_REACH, middle - GLOW_REACH, 2 * GLOW_REACH, 2 * GLOW_REACH);
};

export const fire = (brush, x, y) => {
  firelight(brush, x, y);
  for (let index = 0; index < 9; index++) {
    const angle = (index / 9) * 2 * Math.PI;
    const isInFront = Math.sin(angle) > 0;
    brush.dab(
      x + Math.cos(angle) * 17,
      y + 2 + Math.sin(angle) * 8,
      { long: 5, short: 3.6 },
      colour(STONE, isInFront ? 0.8 : 1.2),
    );
  }
  brush.line(
    [
      [x - 11, y + 4],
      [x + 9, y - 4],
    ],
    4,
    colour([48, 28, 18]),
  );
  brush.line(
    [
      [x + 11, y + 4],
      [x - 9, y - 4],
    ],
    4,
    colour([62, 36, 22]),
  );
  for (const { half, height, rgb } of FLAMES) {
    const flame = [
      [x - half, y - 2],
      [x - half * 0.8, y - height * 0.45],
      [x - half * 0.1, y - height],
      [x + half * 0.35, y - height * 0.6],
      [x + half, y - height * 0.72],
      [x + half * 0.9, y - 2],
      [x, y + 3],
    ];
    brush.fill(flame, colour(rgb));
  }
};

const polesOf = (x, y) => [
  { rgb: [70, 48, 31], from: [x - 16, y + 3], to: [x - 24, y - 34] },
  { rgb: [70, 48, 31], from: [x + 28, y + 3], to: [x + 20, y - 34] },
  { rgb: [98, 70, 44], from: [x - 28, y + 3], to: [x - 20, y - 34] },
  { rgb: [98, 70, 44], from: [x + 16, y + 3], to: [x + 24, y - 34] },
  { rgb: [108, 78, 48], from: [x - 28, y - 30], to: [x + 28, y - 30] },
];

const meatStrips = (random, x, y) =>
  [-14, -4, 6, 15].map((along) => [
    [x + along - 3, y - 30],
    [x + along + 4, y - 30],
    [x + along + 3, y - 14 + random.between(-3, 3)],
    [x + along - 1, y - 11],
  ]);

export const dryingRack = (brush, random, x, y) => {
  const poles = polesOf(x, y);
  const strips = meatStrips(random, x, y);
  poles.forEach(({ from, to }) => brush.line([from, to], 6.4, colour(SOOT)));
  strips.forEach((strip) => brush.line(closed(strip), 3.2, colour(SOOT)));
  poles.forEach(({ rgb, from, to }) => brush.line([from, to], 3.2, colour(rgb)));
  strips.forEach((strip) => brush.fill(strip, colour(MEAT, random.between(0.8, 1.15))));
};
