import { colour } from "../paint/brush.mjs";

const DARK_AIR = colour([44, 36, 62], 1, 0.84);
const UNDER_A_PUFF = colour([24, 19, 36], 1, 0.8);
const PUFF = [70, 60, 94];
const LIT = [126, 114, 156];
const HALF_LIT = [88, 76, 114];
const UNLIT = [50, 42, 72];
const RIM = colour([166, 156, 190], 1, 0.5);
const RAIN = [170, 176, 204];
const AIR_REACH = 200;
const FLATNESS = 0.58;
const STROKES_ON_A_PUFF = 70;
const RAIN_STREAKS = 150;

const puffsOf = (random) => {
  const row = (count, startX, step, y, [least, most]) =>
    Array.from({ length: count }, (_, index) => ({
      x: startX + index * step + random.between(-14, 14),
      y: y + random.between(-14, 16),
      reach: random.between(least, most),
    }));
  const column = (side) =>
    Array.from({ length: 3 }, (_, index) => ({
      x: side * random.between(128, 160),
      y: -24 + index * 34 + random.between(-10, 10),
      reach: random.between(32, 46),
    }));
  return [
    ...row(9, -160, 40, -118, [46, 62]),
    ...row(8, -150, 43, -72, [38, 54]),
    ...column(-1),
    ...column(1),
  ];
};

const shadeOf = (up) => {
  if (up > 0.15) {
    return LIT;
  }
  return up > -0.35 ? HALF_LIT : UNLIT;
};

const underside = ({ layers: { things }, dab }, { x, y, reach }, height) => {
  things.save();
  things.filter = "blur(7px)";
  dab(x + 2, y + height * 0.34, { long: reach * 1.04, short: height }, UNDER_A_PUFF);
  things.restore();
};

const upperRim = (random, { x, y, reach }, height) => {
  const from = random.between(3.4, 3.8);
  const to = random.between(4.9, 5.7);
  return Array.from({ length: 13 }, (_, step) => {
    const angle = from + ((to - from) * step) / 12;
    return [x + Math.cos(angle) * reach * 0.96, y + Math.sin(angle) * height * 0.94];
  });
};

const puff = (brush, random, place) => {
  const { x, y, reach } = place;
  const height = reach * FLATNESS;
  const brightness = random.between(0.82, 1.12);
  underside(brush, place, height);
  brush.dab(x, y, { long: reach, short: height }, colour(PUFF, brightness));
  for (let index = 0; index < STROKES_ON_A_PUFF; index++) {
    const around = random.between(0, 2 * Math.PI);
    const out = Math.sqrt(random.next());
    const stroke = {
      long: random.between(7, 16),
      short: random.between(2, 4.6),
      angle: Math.atan2(Math.cos(around) * height, -Math.sin(around) * reach),
    };
    brush.dab(
      x + Math.cos(around) * reach * out,
      y + Math.sin(around) * height * out,
      stroke,
      colour(shadeOf(-Math.sin(around) * out), brightness * random.between(0.8, 1.15), 0.55),
    );
  }
  brush.line(upperRim(random, place, height), 2, RIM);
};

export const stormClouds = (brush, random) => {
  const air = [
    [-AIR_REACH, -AIR_REACH],
    [AIR_REACH, -AIR_REACH],
    [AIR_REACH, AIR_REACH],
    [-AIR_REACH, AIR_REACH],
  ];
  brush.fill(air, DARK_AIR);
  puffsOf(random).forEach((place) => puff(brush, random, place));
};

export const rain = (brush, random, isMirrored) => {
  const side = isMirrored ? -1 : 1;
  for (let index = 0; index < RAIN_STREAKS; index++) {
    const x = random.between(-165, 190);
    const y = random.between(-62, 128);
    const length = random.between(18, 40);
    const streak = [
      [side * x, y],
      [side * (x - length * 0.32), y + length],
    ];
    brush.line(streak, random.between(1.3, 2.6), colour(RAIN, 1, random.between(0.4, 0.8)));
  }
};
