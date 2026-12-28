import { colour, SOOT } from "../paint/brush.mjs";
import { scaled } from "../paint/noise.mjs";

const OAK_LEAVES = [
  [82, 88, 40],
  [96, 92, 42],
  [128, 90, 40],
  [70, 80, 40],
];
const BARK = [86, 60, 38];
const REED_STEM = [112, 104, 58];
const REED_HEAD = [92, 50, 30];
const REED_LEAF = [128, 122, 66];

const crown = (brush, random, { x, y, across, down, leaves, dabs }) => {
  brush.dab(x, y, { long: across + 3, short: down + 3 }, colour(SOOT, 1, 0.92));
  for (let index = 0; index < dabs; index++) {
    const angle = random.between(0, 6.28);
    const reach = Math.sqrt(random.next());
    const u = Math.cos(angle) * reach;
    const v = Math.sin(angle) * reach;
    const light = 0.95 - 0.42 * (u * 0.55 + v * 0.85) - (reach > 0.85 ? 0.12 : 0);
    brush.dab(
      x + u * across,
      y + v * down,
      {
        long: random.between(4, 8),
        short: random.between(2, 4),
        angle: random.between(-0.9, 0.9),
      },
      colour(leaves, light * random.between(0.72, 1.25)),
    );
  }
};

export const oak = (brush, random, { x, y, height }) => {
  const width = height * 0.42;
  const leaves = random.pick(OAK_LEAVES);
  brush.shadow(x, y, width * 1.1, width * 0.36);
  const lean = random.between(-3, 3);
  brush.line(
    [
      [x, y + 3],
      [x + lean, y - height * 0.5],
    ],
    height * 0.13,
    colour(SOOT),
  );
  brush.line(
    [
      [x, y + 2],
      [x + 1, y - height * 0.5],
    ],
    height * 0.09,
    colour(BARK),
  );
  const crowns = [
    { across: 1, down: 0.72, aside: 0, up: 0.68, brightness: 1, dabs: 130 },
    { across: 0.52, down: 0.38, aside: -0.42, up: 0.5, brightness: 0.86, dabs: 50 },
    { across: 0.46, down: 0.34, aside: 0.46, up: 0.52, brightness: 0.74, dabs: 44 },
  ];
  for (const { across, down, aside, up, brightness, dabs } of crowns) {
    crown(brush, random, {
      x: x + width * aside,
      y: y - height * up,
      across: width * across,
      down: width * down,
      leaves: scaled(leaves, brightness),
      dabs,
    });
  }
};

export const tuft = (brush, random, { x, y, height, blades, rgb }) => {
  for (let index = 0; index < blades; index++) {
    const lean = random.between(-1, 1);
    const blade = [
      [x + lean * height * 0.16, y],
      [x + lean * height * 0.3, y - height * 0.55],
      [x + lean * height * 0.62, y - height * random.between(0.75, 1.1)],
    ];
    brush.line(blade, random.between(1.2, 2.4), colour(rgb, random.between(0.62, 1.3)));
  }
};

export const reeds = (brush, random, { x, y }) => {
  const height = random.between(24, 40);
  tuft(brush, random, { x, y, height, blades: 7, rgb: REED_LEAF });
  if (random.next() < 0.4) {
    return;
  }
  const stem = random.between(28, 42);
  const lean = random.between(-4, 4);
  brush.line(
    [
      [x, y],
      [x + lean, y - stem],
    ],
    1.6,
    colour(REED_STEM),
  );
  brush.dab(x + lean, y - stem - 3, { long: 2.8, short: 7, angle: 0.05 }, colour(REED_HEAD));
};

export const specks = (brush, random, { x, y, count, reach, size, rgb }) => {
  for (let index = 0; index < count; index++) {
    brush.dab(
      x + random.between(-reach[0], reach[0]),
      y + random.between(-reach[1], reach[1]),
      { long: size[0], short: size[1], angle: random.between(-1, 1) },
      colour(rgb, random.between(0.7, 1.2), 0.9),
    );
  }
};
