import { HALF_WIDTH, SQUASH } from "./frames.mjs";
import { layeredNoise, smoothStep } from "./noise.mjs";

const HALF_EDGE = HALF_WIDTH / Math.sqrt(3);
const EDGES = [0, 1, 2, 3, 4, 5].map((index) => {
  const angle = (index * Math.PI) / 3;
  return { index, across: Math.cos(angle), down: Math.sin(angle) };
});

export const SIDES = ["east", "south-east", "south-west", "west", "north-west", "north-east"];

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

const fromMiddleOfSide = (index, x, y) => {
  const { across, down } = EDGES[index];
  const flatY = y / SQUASH;
  const along = flatY * across - x * down;
  return { along, inside: HALF_WIDTH + bulgeOf(index, along) - x * across - flatY * down };
};

export const distanceFromSide = (index, x, y) => {
  const { along, inside } = fromMiddleOfSide(index, x, y);
  return Math.hypot(Math.max(0, inside), Math.max(0, Math.abs(along) - HALF_EDGE));
};

export const distanceFromOtherSides = (index, x, y) =>
  Math.min(
    ...EDGES.filter((edge) => edge.index !== index).map(
      (edge) => fromMiddleOfSide(edge.index, x, y).inside,
    ),
  );

export const placeBySide = (index, along, inside) => {
  const { across, down } = EDGES[index];
  const out = HALF_WIDTH - inside;
  return { x: across * out - down * along, y: (down * out + across * along) * SQUASH };
};

export const widestInsideTile = (y, margin) => {
  const reach = HALF_WIDTH - margin;
  return Math.min(reach, 2 * reach - (Math.abs(y) / SQUASH) * Math.sqrt(3));
};

export const highestInsideTile = (x, margin) => {
  const reach = HALF_WIDTH - margin;
  return Math.abs(x) < reach ? ((2 * reach - Math.abs(x)) * SQUASH) / Math.sqrt(3) : 0;
};

export const isInsideTile = (x, y, margin) => Math.abs(x) < widestInsideTile(y, margin);
