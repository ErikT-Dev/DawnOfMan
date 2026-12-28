import { HALF_WIDTH, SQUASH } from "./frames.mjs";
import { layeredNoise, smoothStep } from "./noise.mjs";

const HALF_EDGE = HALF_WIDTH / Math.sqrt(3);
const EDGES = [0, 1, 2, 3, 4, 5].map((index) => {
  const angle = (index * Math.PI) / 3;
  return { index, across: Math.cos(angle), down: Math.sin(angle) };
});

const bulgeOfFirstHalf = (index, along) => {
  const taper = smoothStep(HALF_EDGE, HALF_EDGE - 22, Math.abs(along));
  const wave = layeredNoise(along / 40 + 40 + 31 * index, 7.3 + 13 * index, 4) - 0.47;
  return 22 * wave * taper;
};

const bulgeOf = (index, along) =>
  index < 3 ? bulgeOfFirstHalf(index, along) : -bulgeOfFirstHalf(index - 3, -along);

export const distanceOutsideTile = (x, y) => {
  const flatY = y / SQUASH;
  let distance = -Infinity;
  for (const { index, across, down } of EDGES) {
    const out = x * across + flatY * down - HALF_WIDTH;
    if (out < -60) {
      continue;
    }
    distance = Math.max(distance, out - bulgeOf(index, flatY * across - x * down));
  }
  return Math.max(distance, -60);
};

export const isInsideTile = (x, y, margin) => {
  const across = Math.abs(x);
  const down = Math.abs(y) / SQUASH;
  const reach = HALF_WIDTH - margin;
  return across < reach && across / 2 + (down * Math.sqrt(3)) / 2 < reach;
};
