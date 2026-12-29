const SIZE = 256;

const table = new Float32Array(SIZE * SIZE);
let state = 77;
for (let index = 0; index < table.length; index++) {
  state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
  table[index] = state / 4294967296;
}

export const noiseAt = (x, y) => {
  const column = Math.floor(x);
  const row = Math.floor(y);
  let u = x - column;
  let v = y - row;
  u *= u * (3 - 2 * u);
  v *= v * (3 - 2 * v);
  const left = column & 255;
  const right = (column + 1) & 255;
  const top = SIZE * (row & 255);
  const bottom = SIZE * ((row + 1) & 255);
  const above = table[left + top] * (1 - u) + table[right + top] * u;
  const below = table[left + bottom] * (1 - u) + table[right + bottom] * u;
  return above * (1 - v) + below * v;
};

const SECOND_RANDOM = 9973;

export const randomInCell = (column, row) => {
  const cell = (column & 255) + SIZE * (row & 255);
  return [table[cell], table[(cell + SECOND_RANDOM) % table.length]];
};

export const layeredNoise = (x, y, octaves) => {
  let strength = 0.5;
  let total = 0;
  for (let octave = 0; octave < octaves; octave++) {
    total += strength * noiseAt(x, y);
    x = x * 2.03 + 17.3;
    y = y * 2.03 + 9.1;
    strength *= 0.52;
  }
  return total;
};

export const clamp = (value) => Math.max(0, Math.min(1, value));

export const smoothStep = (from, to, value) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

export const mix = (first, second, share) =>
  first.map((value, index) => value + (second[index] - value) * share);

export const scaled = (colour, factor) => colour.map((value) => value * factor);
