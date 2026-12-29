import { randomInCell } from "../map/paint/noise.mjs";

const wrapped = (value, period) => ((value % period) + period) % period;

const cellNoise = (x, y, columns, rows, seed) => {
  const column = Math.floor(x);
  const row = Math.floor(y);
  const smooth = (share) => share * share * (3 - 2 * share);
  const u = smooth(x - column);
  const v = smooth(y - row);
  const at = (aside, down) =>
    randomInCell(wrapped(column + aside, columns) + seed, wrapped(row + down, rows) + seed)[0];
  const above = at(0, 0) * (1 - u) + at(1, 0) * u;
  const below = at(0, 1) * (1 - u) + at(1, 1) * u;
  return above * (1 - v) + below * v;
};

export const createTiledNoise =
  ({ width, height }) =>
  (x, y, { across, down, octaves, seed }) => {
    let strength = 0.5;
    let total = 0;
    let most = 0;
    for (let octave = 0; octave < octaves; octave++) {
      const columns = across * 2 ** octave;
      const rows = down * 2 ** octave;
      const place = seed + octave * 31;
      total +=
        strength * cellNoise((x / width) * columns, (y / height) * rows, columns, rows, place);
      most += strength;
      strength *= 0.55;
    }
    return total / most;
  };
