import { colour, SOOT } from "../paint/brush.mjs";
import { scaled } from "../paint/noise.mjs";

const OAK_LEAVES = [
  [82, 88, 40],
  [96, 92, 42],
  [128, 90, 40],
  [70, 80, 40],
];
const BARK = [86, 60, 38];
const JUNGLE_BARK = [56, 38, 25];
const JUNGLE_BARK_LIGHT = [96, 68, 42];
const PALM_BARK = [98, 70, 42];
const PALM_LEAF = [71, 106, 46];
const CONIFER_BARK = [44, 30, 22];
const NEEDLES = [51, 76, 70];
const NEEDLE_LAYERS = 9;
const JUNGLE_CROWNS = [
  { leaves: [47, 78, 38], across: 1, down: 0.7, aside: 0, up: 0.74, dabs: 170 },
  { leaves: [42, 72, 36], across: 0.55, down: 0.4, aside: -0.5, up: 0.57, dabs: 70 },
  { leaves: [34, 59, 32], across: 0.5, down: 0.37, aside: 0.52, up: 0.6, dabs: 60 },
];
const BUSH_LEAVES = [
  [98, 106, 59],
  [131, 102, 62],
  [125, 68, 46],
  [82, 93, 57],
];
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

export const jungleTree = (brush, random, { x, y, height }) => {
  const width = height * 0.36;
  brush.shadow(x, y, width * 1.15, width * 0.4);
  const trunk = [
    [x - 1, y + 2],
    [x + random.between(-4, 4), y - height * 0.35],
    [x, y - height * 0.65],
  ];
  brush.line(trunk, height * 0.075, colour(JUNGLE_BARK));
  brush.line(
    [
      [x - 3, y],
      [x - 2, y - height * 0.5],
    ],
    height * 0.02,
    colour(JUNGLE_BARK_LIGHT),
  );
  for (const { leaves, across, down, aside, up, dabs } of JUNGLE_CROWNS) {
    crown(brush, random, {
      x: x + width * aside,
      y: y - height * up,
      across: width * across,
      down: width * down,
      leaves,
      dabs,
    });
  }
};

const palmLeaf = (brush, random, { x, y, angle, length }) => {
  const isLit = Math.cos(angle) < 0;
  for (let index = 0; index < 13; index++) {
    const along = index / 13;
    brush.dab(
      x + Math.cos(angle) * length * along,
      y + Math.sin(angle) * length * along * 0.7 + length * 0.5 * along * along,
      {
        long: 6 * (1 - along * 0.5),
        short: 2.1,
        angle: angle + (index % 2 === 1 ? 0.8 : -0.8) + along,
      },
      colour(PALM_LEAF, (isLit ? 1.2 : 0.8) * random.between(0.75, 1.15)),
    );
  }
};

export const palm = (brush, random, { x, y, height, lean }) => {
  const [topX, topY] = [x + lean * height * 0.22, y - height];
  const trunk = [
    [x, y],
    [x + lean * height * 0.06, y - height * 0.5],
    [topX, topY],
  ];
  brush.shadow(x, y, height * 0.3, height * 0.1);
  brush.line(trunk, height * 0.06 + 2, colour(SOOT));
  brush.line(trunk, height * 0.05, colour(PALM_BARK));
  for (let leaf = 0; leaf < 9; leaf++) {
    palmLeaf(brush, random, {
      x: topX,
      y: topY,
      angle: 0.38 - Math.PI * (leaf / 8) * 1.24,
      length: height * random.between(0.36, 0.48),
    });
  }
};

export const conifer = (brush, random, { x, y, height }) => {
  const width = height * 0.3;
  const brightness = random.between(0.82, 1.15);
  brush.shadow(x, y, width * 1.1, width * 0.36);
  brush.line(
    [
      [x, y + 3],
      [x, y - height * 0.5],
    ],
    height * 0.055,
    colour(CONIFER_BARK),
  );
  const outline = [
    [x - width - 2, y - height * 0.1],
    [x, y - height - 4],
    [x + width + 2, y - height * 0.1],
    [x, y - height * 0.03],
  ];
  brush.fill(outline, colour(SOOT, 1, 0.9));
  for (let layer = 0; layer < NEEDLE_LAYERS; layer++) {
    const up = layer / NEEDLE_LAYERS;
    const layerY = y - height * (0.12 + 0.84 * up);
    const reach = width * (1 - up) * (layer % 2 === 1 ? 0.84 : 1.05) + 2;
    for (let branch = 0; branch < 13; branch++) {
      const side = random.between(-1, 1);
      brush.line(
        [
          [x + side * reach * 0.15, layerY - height * 0.07],
          [x + side * reach * 0.7, layerY],
          [x + side * reach, layerY + height * 0.05],
        ],
        height * 0.02 + 0.8,
        colour(NEEDLES, (side < -0.05 ? 1.3 : 0.72) * brightness * random.between(0.75, 1.2)),
      );
    }
  }
};

export const bush = (brush, random, { x, y, width }) => {
  const leaves = random.pick(BUSH_LEAVES);
  brush.shadow(x, y, width * 0.62, width * 0.2);
  const [across, down] = [width * 0.5, width * 0.34];
  crown(brush, random, { x, y: y - width * 0.3, across, down, leaves, dabs: 44 });
  crown(brush, random, {
    x: x - width * 0.3,
    y: y - width * 0.16,
    across: width * 0.28,
    down: width * 0.2,
    leaves: scaled(leaves, 0.85),
    dabs: 16,
  });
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
