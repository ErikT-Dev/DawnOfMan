import { layeredNoise, mix, scaled, smoothStep } from "../map/paint/noise.mjs";

const MARGIN = 12;
const ROUNDNESS = 118;
const BORDER = [18, 12, 9];

const outsideOf = (x, y, size, offset) => {
  const reach = size / 2 - MARGIN - ROUNDNESS;
  const across = Math.abs(x - size / 2) - reach;
  const down = Math.abs(y - size / 2) - reach;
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
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const start = (y * size + x) * 3;
      const outside = outsideOf(x, y, size, offset);
      const grain = layeredNoise(x / 6 + offset, y / 5, 3);
      const scene = [pixels[start], pixels[start + 1], pixels[start + 2]];
      const bordered = mix(scene, BORDER, smoothStep(-25, -21, outside));
      const share = ringShareAt(x, y, outside, offset, grain);
      const rgb = mix(bordered, scaled(ring, 0.62 + 0.8 * grain), share);
      const alpha = 255 * smoothStep(1, -1, outside);
      result.set(
        [...rgb, alpha].map((value) => Math.max(0, Math.min(255, value))),
        (y * size + x) * 4,
      );
    }
  }
  return result;
};
