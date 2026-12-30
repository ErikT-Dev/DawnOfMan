import { closed, colour, SOOT } from "../paint/brush.mjs";

const HIDE = [146, 106, 66];
const HIDE_IN_SHADE = [92, 62, 40];
const POLE = [84, 60, 38];
const PALE_STITCH = [206, 190, 158];
const DOORWAY = [20, 13, 10];
const DOOR_FLAP = [190, 146, 96];

const poles = (brush, { x, y, width, height }) => {
  for (const [top, lift] of [
    [-0.1, 1.17],
    [0.05, 1.17],
    [0.13, 1.17],
  ]) {
    const pole = [
      [x + top * width, y - height * lift],
      [x - top * 0.3 * width, y - height * 0.8],
    ];
    brush.line(pole, 3.4, colour(POLE));
  }
};

const hides = (brush, random, { x, y, width, height }) => {
  for (let index = 0; index < 70; index++) {
    const down = random.between(0.05, 0.97);
    const further = Math.min(1, down + 0.12);
    const aside = random.between(-1, 1);
    const strand = [
      [x + aside * width * 0.5 * down, y - height * (1 - down)],
      [x + aside * width * 0.52 * further, y - height * (1 - further)],
    ];
    const rgb = aside < 0.12 ? [164, 122, 78] : [88, 60, 40];
    brush.line(strand, random.between(1, 3), colour(rgb, random.between(0.75, 1.2), 0.6));
  }
};

const bandAt = ({ x, y, width, height }, down) => [
  [x - width * 0.5 * down, y - height * (1 - down)],
  [x - width * 0.24 * down, y - height * (1 - down) + height * 0.08 * down],
  [x + width * 0.24 * down, y - height * (1 - down) + height * 0.08 * down],
  [x + width * 0.5 * down, y - height * (1 - down)],
];

export const tent = (brush, random, place, { cloth }) => {
  const { x, y, width, height } = place;
  brush.shadow(x + 6, y, width * 0.72, width * 0.2, 0.85);
  poles(brush, place);
  const top = [x + width * 0.05, y - height];
  const right = [x + width * 0.52, y - height * 0.03];
  const outline = [
    [x - width * 0.52, y - height * 0.02],
    [x - width * 0.035, y - height],
    top,
    right,
    [x + width * 0.28, y + height * 0.08],
    [x, y + height * 0.11],
    [x - width * 0.28, y + height * 0.08],
  ];
  brush.line(closed(outline), 6, colour(SOOT));
  brush.fill(outline, colour(HIDE));
  const shaded = [
    outline[1],
    top,
    right,
    [x + width * 0.28, y + height * 0.08],
    [x + width * 0.12, y + height * 0.1],
  ];
  brush.fill(shaded, colour(HIDE_IN_SHADE));
  brush.within(outline, () => {
    hides(brush, random, place);
    brush.line(bandAt(place, 0.5), height * 0.11, colour(cloth, 1.02));
    brush.line(bandAt(place, 0.42), 2, colour(PALE_STITCH, 1, 0.9));
    brush.line(bandAt(place, 0.585), 2, colour(PALE_STITCH, 1, 0.9));
  });
  const doorLeft = [x - width * 0.13, y + height * 0.1];
  const doorTop = [x - width * 0.035, y - height * 0.44];
  brush.fill([doorLeft, doorTop, [x + width * 0.09, y + height * 0.105]], colour(DOORWAY));
  brush.line([doorLeft, doorTop], 2.4, colour(DOOR_FLAP));
};
