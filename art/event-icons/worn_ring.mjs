import { layeredNoise, mix, scaled, smoothStep } from "../map/paint/noise.mjs";

const DRAWN_SIZE = 264;
const MARGIN = 12;
const ROUNDNESS = 118;
const BORDER = [18, 12, 9];

const outsideOf = (x, y, offset) => {
  const reach = DRAWN_SIZE / 2 - MARGIN - ROUNDNESS;
  const across = Math.abs(x - DRAWN_SIZE / 2) - reach;
  const down = Math.abs(y - DRAWN_SIZE / 2) - reach;
  const corner = Math.hypot(Math.max(across, 0), Math.max(down, 0));
  const broad = 13 * (layeredNoise(x / 52 + offset, y / 52, 2) - 0.4);
  const fine = 6 * (layeredNoise(x / 13 + offset, y / 13, 2) - 0.4);
  return corner + Math.min(Math.max(across, down), 0) - ROUNDNESS + broad + fine;
};

const ringShareAt = (x, y, outside, offset, grain) => {
  const wave = 9 * (layeredNoise(x / 14 + offset, y / 14 + 5, 2) - 0.37);
  const inner = smoothStep(-19, -17, outside + wave);
  return inner * smoothStep(-6, -8, outside) * smoothStep(0.2, 0.3, grain);
};

export const ringed = (pixels, size, { ring, offset }) => {
  const result = Buffer.alloc(size * size * 4);
  const step = DRAWN_SIZE / size;
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const start = (row * size + column) * 3;
      const x = column * step;
      const y = row * step;
      const outside = outsideOf(x, y, offset);
      const grain = layeredNoise(x / 6 + offset, y / 5, 3);
      const scene = [pixels[start], pixels[start + 1], pixels[start + 2]];
      const bordered = mix(scene, BORDER, smoothStep(-25, -21, outside));
      const share = ringShareAt(x, y, outside, offset, grain);
      const rgb = mix(bordered, scaled(ring, 0.62 + 0.8 * grain), share);
      const alpha = 255 * smoothStep(step, -step, outside);
      result.set(
        [...rgb, alpha].map((value) => Math.max(0, Math.min(255, value))),
        (row * size + column) * 4,
      );
    }
  }
  return result;
};
