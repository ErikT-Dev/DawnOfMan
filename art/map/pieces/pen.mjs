import { beast } from "../animals/beast.mjs";
import { colour, SOOT } from "../paint/brush.mjs";

const PARTS_OF_HALF_A_FENCE = 11;
const FENCE = { y: -18, halfWidth: 118, halfDepth: 52 };
const RAIL = [138, 98, 60];
const RAIL_HEIGHTS = [12, 24];
const POST = [116, 80, 50];
const ANIMALS = [
  { kind: "cow", x: -46, y: -34, size: 0.72, isMirrored: false, rgb: [122, 68, 38] },
  { kind: "goat", x: 46, y: -30, size: 0.6, isMirrored: true, rgb: [190, 170, 134] },
  { kind: "goat", x: 6, y: 4, size: 0.56, isMirrored: false, rgb: [160, 116, 72] },
];

const rails = (brush, random, [x, y], [nextX, nextY]) => {
  for (const height of RAIL_HEIGHTS) {
    const rail = [
      [x, y - height],
      [nextX, nextY - height],
    ];
    brush.line(rail, 6.4, colour(SOOT));
    brush.line(rail, 3.4, colour(RAIL, random.between(0.8, 1.15)));
  }
};

const post = (brush, [x, y]) => {
  brush.shadow(x, y, 6, 2.4, 0.7);
  const upTo = (foot, top) => [
    [x, y + foot],
    [x, y - top],
  ];
  brush.line(upTo(2, 32), 8.4, colour(SOOT));
  brush.line(upTo(1, 30.5), 5, colour(POST));
};

const halfFence = (random, side) => {
  const posts = Array.from({ length: PARTS_OF_HALF_A_FENCE + 1 }, (_, index) => {
    const angle = (Math.PI * index) / PARTS_OF_HALF_A_FENCE;
    return [Math.cos(angle) * FENCE.halfWidth, FENCE.y + side * Math.sin(angle) * FENCE.halfDepth];
  });
  return posts.map((place, index) => ({
    y: place[1] + 0.5,
    draw: (brush) => {
      const next = posts[index + 1];
      if (next !== undefined) {
        rails(brush, random, place, next);
      }
      post(brush, place);
    },
  }));
};

export const pen = (random) => [
  ...halfFence(random, -1),
  ...ANIMALS.map((animal) => ({
    y: animal.y,
    draw: (brush) => beast(brush, random, { ...animal, y: animal.y - 12 }),
  })),
  ...halfFence(random, 1),
];
