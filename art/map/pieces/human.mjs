import { closed, colour, SOOT } from "../paint/brush.mjs";

const SKIN = [138, 66, 38];
const BONE = [214, 200, 170];
const HAIR = [44, 28, 20];
const HIDE = [112, 78, 48];
const HIDE_STRANDS = [134, 96, 60];
const WOOD = [156, 116, 74];
const FLINT = [204, 194, 172];

const LIMBS = [
  {
    path: [
      [-1, -40, 8],
      [-7, -24, 8],
      [-12, -12, 4.6],
      [-19, 1, 3],
      [-15, 2, 2.4],
    ],
    brightness: 0.72,
  },
  {
    path: [
      [-4, -65, 5.4],
      [-15, -58, 4],
      [-20, -48, 3],
    ],
    brightness: 0.72,
  },
  {
    path: [
      [2, -40, 8.6],
      [11, -26, 7.6],
      [10, -13, 4.8],
      [13, 1, 3],
      [18, 2, 2.4],
    ],
    brightness: 1.05,
  },
  {
    path: [
      [2, -73, 5],
      [5, -79, 8],
      [7, -80, 7],
    ],
    brightness: 1.1,
  },
  {
    path: [
      [6, -85, 5],
      [0, -83, 7],
      [-4, -77, 6],
      [-7, -70, 2],
    ],
    brightness: 1,
    rgb: HAIR,
  },
];
const REACHING_ARM = [
  [4, -66, 5.4],
  [13, -58, 4],
  [21, -62, 3],
];
const CLOAK = [
  [-7, -70],
  [4, -72],
  [9, -64],
  [8, -50],
  [10, -37],
  [5, -33],
  [1, -37],
  [-4, -31],
  [-8, -36],
  [-13, -30],
  [-12, -46],
  [-10, -60],
];
const SPEAR = [
  [31, -1],
  [15, -104],
];
const SPEAR_HEAD = [
  [13, -102],
  [12.6, -117],
  [18, -104],
];
const SHOULDER_BAND = [
  [-9, -67],
  [-2, -62],
  [8, -63],
];
const WAIST_BAND = [
  [-12, -45],
  [-2, -42],
  [9, -44],
];
const KNEE_STRAP = [
  [12, -26],
  [8, -25],
];
const STEPS = 16;

const createFigure = (brush, size) => {
  const placed = (points) => points.map(([x, y]) => [x * size, y * size]);
  const limb = (path, extra, style) => {
    for (let joint = 0; joint < path.length - 1; joint++) {
      for (let step = 0; step <= STEPS; step++) {
        const [x, y, thickness] = path[joint].map(
          (value, axis) => value + ((path[joint + 1][axis] - value) * step) / STEPS,
        );
        const radius = (thickness / 2 + extra) * size;
        brush.dab(x * size, y * size, { long: radius, short: radius }, style);
      }
    }
  };
  const line = (points, width, style) => brush.line(placed(points), width * size, style);
  const fill = (points, style) => brush.fill(placed(points), style);
  return { limb, line, fill };
};

const silhouette = (figure, style, { limb, spear, cloak }) => {
  for (const path of [...LIMBS.map((part) => part.path), REACHING_ARM]) {
    figure.limb(path, limb, style);
  }
  figure.line(SPEAR, spear, style);
  figure.line(closed(SPEAR_HEAD), limb * 1.6, style);
  figure.line(closed(CLOAK), cloak, style);
};

const furOnCloak = (figure, random) => {
  for (let strand = 0; strand < 80; strand++) {
    const y = random.between(-69, -37);
    const x = random.between(-10, 7);
    const brightness = (x < -2 ? 0.62 : 1) * random.between(0.6, 1.35);
    const end = [x - random.between(0, 1.6), y + random.between(3, 7)];
    figure.line([[x, y], end], random.between(0.8, 1.6), colour(HIDE_STRANDS, brightness, 0.85));
  }
};

export const human = (brush, random, { cloth }, size) => {
  const figure = createFigure(brush, size);
  brush.shadow(3, 0, 21 * size, 5 * size, 0.95);
  silhouette(figure, colour(BONE), { limb: 4.6, spear: 9.6, cloak: 9.4 });
  silhouette(figure, colour(SOOT), { limb: 2.1, spear: 5.4, cloak: 4.4 });
  for (const { path, brightness, rgb = SKIN } of LIMBS) {
    figure.limb(path, 0, colour(rgb, brightness));
  }
  figure.fill(CLOAK, colour(HIDE));
  furOnCloak(figure, random);
  figure.line(SHOULDER_BAND, 4.2, colour(cloth, 1.25));
  figure.line(WAIST_BAND, 3.4, colour(cloth, 1.15));
  figure.line(SPEAR, 2.3, colour(WOOD));
  figure.fill(SPEAR_HEAD, colour(FLINT));
  figure.limb(REACHING_ARM, 0, colour(SKIN, 1.15));
  figure.line(KNEE_STRAP, 1.6, colour(BONE, 0.95, 0.8));
};
