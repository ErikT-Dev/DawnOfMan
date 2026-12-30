import { closed, colour, SOOT } from "../paint/brush.mjs";

const RIDGE_LIGHT = [184, 164, 134];
const SNOW = [206, 210, 208];
const SLOPE_STEPS = 11;
const SNOW_STROKES = 190;

const outlineOf = (random, { x, y, width, height }) => {
  const peak = random.between(0.38, 0.56);
  const slope = [];
  for (let step = 0; step <= SLOPE_STEPS; step++) {
    const along = step / SLOPE_STEPS;
    const rise = along < peak ? along / peak : (1 - along) / (1 - peak);
    const isFoot = step === 0 || step === SLOPE_STEPS;
    slope.push([
      x + (along - 0.5) * width * 1.1 + random.between(-0.02, 0.02) * width,
      y - height * Math.pow(rise, 0.8) * (isFoot ? 0 : random.between(0.82, 1.06)),
    ]);
  }
  const foot = [
    [x + width * 0.3, y + height * 0.09],
    [x - width * 0.05, y + height * 0.13],
    [x - width * 0.34, y + height * 0.08],
  ];
  return { slope, foot };
};

const ridgeBelow = ([topX, topY], { y, width, height }) => [
  [topX, topY],
  [topX + width * 0.05, y - height * 0.68],
  [topX - width * 0.03, y - height * 0.42],
  [topX + width * 0.07, y - height * 0.18],
  [topX + width * 0.02, y + height * 0.12],
];

const hatch = (brush, random, { x, y, width, height, rgb }, ridge) => {
  for (let index = 0; index < width * 1.5; index++) {
    const startX = x + random.between(-0.52, 0.52) * width;
    const startY = y + random.between(-1, 0.1) * height;
    const ridgeX = (ridge.find(([, ridgeY]) => ridgeY > startY) ?? ridge[0])[0];
    const isLit = startX < ridgeX;
    const side = isLit ? -1 : 1;
    const length = random.between(6, 19);
    const brightness = isLit ? random.between(0.78, 1.42) : random.between(0.3, 0.66);
    brush.line(
      [
        [startX, startY],
        [startX + side * 0.42 * length, startY + length * 0.62],
        [startX + side * 0.52 * length, startY + length],
      ],
      random.between(1.2, 4),
      colour(rgb, brightness, 0.72),
    );
  }
};

const cracks = (brush, random, { x, y, width, height }) => {
  for (let index = 0; index < 5; index++) {
    const startX = x + random.between(-0.35, 0.35) * width;
    const startY = y - height * random.between(0.15, 0.6);
    brush.line(
      [
        [startX, startY],
        [startX + random.between(-5, 5), startY + height * 0.1],
        [startX + random.between(-9, 9), startY + height * 0.22],
      ],
      random.between(1.4, 2.6),
      colour(SOOT, 1, 0.75),
    );
  }
};

const snow = (brush, random, [topX, topY], { width, height }) => {
  for (let index = 0; index < SNOW_STROKES; index++) {
    const down = random.next();
    const across = random.between(-1, 1) * (0.05 + down * 0.25);
    const x = topX + across * width;
    const y = topY + down * 0.4 * height;
    if (down <= 0.55 + 0.45 * Math.abs(Math.sin(across * 30))) {
      brush.line(
        [
          [x, y],
          [x + random.between(-3, 3), y + random.between(5, 13)],
        ],
        random.between(2.5, 5),
        colour(SNOW, (across < 0.02 ? 1.05 : 0.68) * random.between(0.88, 1.1)),
      );
    }
  }
};

export const crag = (brush, random, place) => {
  const { x, y, width, rgb } = place;
  brush.shadow(x, y, width * 0.7, width * 0.16, 0.8);
  const { slope, foot } = outlineOf(random, place);
  const highest = Math.min(...slope.map(([, pointY]) => pointY));
  const top = slope.findIndex(([, pointY]) => pointY === highest);
  const ridge = ridgeBelow(slope[top], place);
  const outline = [...slope, ...foot];
  brush.fill(outline, colour(rgb, 0.55));
  brush.line(closed(outline), 5, colour(SOOT));
  brush.fill([...slope.slice(0, top + 1), ...ridge.slice(1), foot[2]], colour(rgb, 1.02));
  brush.within(outline, () => {
    hatch(brush, random, place, ridge);
    cracks(brush, random, place);
    if (place.isSnowy === true) {
      snow(brush, random, slope[top], place);
    }
  });
  brush.line(slope.slice(1, top + 2), 2, colour(RIDGE_LIGHT, 1, 0.6));
};

export const boulder = (brush, random, { x, y, width, rgb }) => {
  const height = width * random.between(0.5, 0.68);
  const middle = y - height * 0.36;
  brush.shadow(x, y, width * 0.7, width * 0.2, 0.7);
  const outline = Array.from({ length: 9 }, (_, index) => {
    const angle = (index / 9) * 2 * Math.PI;
    const reach = random.between(0.88, 1.1);
    return [
      x + Math.cos(angle) * width * 0.5 * reach,
      middle + Math.sin(angle) * height * 0.55 * reach,
    ];
  });
  brush.fill(outline, colour(rgb, 0.62));
  brush.line(closed(outline), 3, colour(SOOT));
  const lit = outline.map(([pointX, pointY]) => [
    x - width * 0.07 + (pointX - x) * 0.74,
    y - height * 0.5 + (pointY - middle) * 0.66,
  ]);
  brush.fill(lit, colour(rgb, 1.08));
  for (let index = 0; index < 7; index++) {
    brush.line(
      [
        [x + random.between(-0.36, 0.2) * width, y - height * random.between(0.35, 0.75)],
        [x + random.between(-0.36, 0.25) * width, y - height * random.between(0.3, 0.7)],
      ],
      random.between(1, 2),
      colour(rgb, random.between(0.8, 1.35), 0.7),
    );
  }
};
