import { colour, SOOT } from "../paint/brush.mjs";

const FURROWS = 4;
const EARTH = [70, 46, 30];
const EARTH_IN_SHADE = [44, 28, 18];
const EARTH_IN_LIGHT = [98, 64, 40];
const STALK = [164, 130, 58];
const GRAIN = [226, 180, 78];

const earth = (brush, y, half) => {
  const row = (margin, down) => [
    [-half + margin, y + down],
    [half - margin, y + down],
  ];
  brush.dab(0, y + 2, { long: half + 5, short: 9 }, colour(EARTH));
  brush.line(row(0, 3), 10, colour(EARTH_IN_SHADE));
  brush.line(row(2, 1), 5, colour(EARTH_IN_LIGHT));
};

const earOfGrain = (brush, random, x, y) => {
  const height = random.between(29, 37);
  const lean = random.between(-3, 3);
  const top = y - height;
  const stalk = [
    [x, y + 1],
    [x + lean, top],
  ];
  brush.line(stalk, 4, colour(SOOT));
  brush.line(stalk, 2, colour(STALK));
  const ear = [
    [x + lean, top + 10],
    [x + lean * 1.5, top - 11],
  ];
  brush.line(ear, 10, colour(SOOT));
  for (let row = 0; row < 4; row++) {
    for (const side of [-1, 1]) {
      const grain = { long: 2.3, short: 3.4, angle: side * 0.5 };
      const style = colour(GRAIN, random.between(0.8, 1.15));
      brush.dab(x + lean + side * 2.4, top + 8 - row * 5, grain, style);
    }
  }
  brush.dab(x + lean, top - 11, { long: 1.8, short: 3.6 }, colour(GRAIN));
};

export const field = (random) =>
  Array.from({ length: FURROWS }, (_, index) => {
    const y = -62 + index * 29;
    const half = 94 + index * 11;
    const draw = (brush) => {
      earth(brush, y, half);
      for (let along = -half + 6; along < half - 4; along += 15) {
        earOfGrain(brush, random, along + random.between(-2.5, 2.5), y);
      }
    };
    return { y, draw };
  });
