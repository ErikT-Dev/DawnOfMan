import { closed, colour, SOOT } from "../paint/brush.mjs";
import { placeBySide } from "../paint/tile_edge.mjs";
import { hasCliff } from "./cliff.mjs";

const ROCK = [66, 64, 60];
const LIT_ROCK = [124, 114, 98];
const SCRATCH = [148, 134, 112];
const WET_MOSS = [44, 58, 38];
const KELP = [30, 62, 46];
const PALE_KELP = [62, 72, 40];
const FOAM = [196, 212, 200];
const WATER_SHADOW = "rgba(8,20,26,0.6)";
const ROCK_OUTLINE = [
  [-0.52, 0.1],
  [-0.46, -0.26],
  [-0.2, -0.72],
  [0.04, -0.95],
  [0.26, -0.6],
  [0.48, -0.24],
  [0.54, 0.1],
  [0.1, 0.2],
  [-0.3, 0.19],
];
const FULL_TURN = 2 * Math.PI;
const ARCS = 9;
const STEPS_IN_AN_ARC = 5;

const foamRing = (brush, random, { x, y, long, short }) => {
  for (const { wider, width, alpha } of [
    { wider: 0, width: 3, alpha: 0.7 },
    { wider: 1, width: 1.8, alpha: 0.32 },
  ]) {
    for (let arc = 0; arc < ARCS; arc++) {
      const from = (arc / ARCS) * FULL_TURN;
      const turn = random.between(0.35, 0.66);
      const points = Array.from({ length: STEPS_IN_AN_ARC + 1 }, (_, step) => {
        const angle = from + (turn * step) / STEPS_IN_AN_ARC;
        return [
          x + Math.cos(angle) * (long + 3 + wider * 8),
          y + Math.sin(angle) * (short + 2 + wider * 5),
        ];
      });
      if (random.next() >= 0.22) {
        brush.line(points, width, colour(FOAM, 1, alpha));
      }
    }
  }
};

const rock = (brush, random, { x, y, width }) => {
  const height = width * random.between(0.55, 0.95);
  const uneven = () => random.between(-0.05, 0.05);
  const outline = ROCK_OUTLINE.map(([across, down]) => [
    x + (across + uneven()) * width,
    y + (down + uneven()) * height,
  ]);
  foamRing(brush, random, { x, y: y + height * 0.06, long: width * 0.56, short: width * 0.2 });
  const shadow = { long: width * 0.74, short: width * 0.26 };
  brush.dab(x + width * 0.16, y + height * 0.16, shadow, WATER_SHADOW);
  brush.fill(outline, colour(ROCK));
  brush.line(closed(outline), 2.8, colour(SOOT));
  const ridge = [x + width * 0.04, y - height * 0.3];
  const foot = [x - width * 0.06, y + height * 0.1];
  brush.fill([...outline.slice(1, 4), ridge, foot, outline[0]], colour(LIT_ROCK));
  for (let index = 0; index < 9; index++) {
    const scratch = [
      [x + random.between(-0.36, 0.02) * width, y - height * random.between(0.2, 0.5)],
      [x + random.between(-0.36, 0.06) * width, y - height * random.between(0, 0.3)],
    ];
    brush.line(scratch, random.between(1, 2.2), colour(SCRATCH, random.between(0.6, 1.2), 0.7));
  }
  const waterline = [outline[0], outline[8], outline[7], outline[6]];
  brush.line(waterline, height * 0.13 + 1.4, colour(WET_MOSS, 1, 0.85));
};

const kelp = (random, { x, y }) => {
  const [rootX, rootY] = [x + random.between(-26, 26), y + random.between(-11, 11)];
  const [length, lean] = [random.between(12, 26), random.between(-0.5, 0.5)];
  const [sway, width] = [random.between(0, FULL_TURN), random.between(1.6, 3)];
  const rgba = colour(random.pick([KELP, KELP, PALE_KELP]), random.between(0.75, 1.25), 0.8);
  const stem = [0, 1, 2, 3, 4, 5].map((step) => [
    rootX + Math.sin(step * 1.3 + sway) * 2.6 + lean * step * 3,
    rootY - (length * step) / 5,
  ]);
  return { y: rootY, draw: (brush) => brush.line(stem, width, rgba) };
};

const kelpBeds = (random, side) =>
  [0, 1].flatMap(() => {
    const bed = placeBySide(side, random.between(-70, 70), random.between(48, 84));
    return Array.from({ length: 11 }, () => kelp(random, bed));
  });

const rockAt = (random, place) => ({
  y: place.y,
  draw: (brush) => rock(brush, random, place),
});

const rocksInTheWater = (random, side) => {
  const far = random.between(30, 44) + (hasCliff(side) ? 12 : 0);
  const { x, y } = placeBySide(side, random.between(-56, 56), far);
  return [
    { x, y, width: random.between(26, 40) },
    { x: x + 24, y: y + 9, width: random.between(12, 20) },
    { x: x - 20, y: y + 12, width: random.between(9, 15) },
  ].map((place) => rockAt(random.fork(), place));
};

const rocksBelowTheCliff = (random, side) =>
  Array.from({ length: 9 }, () => {
    const { x, y } = placeBySide(side, random.between(-80, 80), 0);
    const place = { x, y: y + random.between(20, 27), width: random.between(7, 15) };
    return rockAt(random.fork(), place);
  });

export const shoreThings = (random, side, hasRocks) => {
  const [forKelp, forRocks, forCliff] = [random.fork(), random.fork(), random.fork()];
  return [
    ...kelpBeds(forKelp, side),
    ...(hasRocks ? rocksInTheWater(forRocks, side) : []),
    ...(hasCliff(side) ? rocksBelowTheCliff(forCliff, side) : []),
  ];
};
