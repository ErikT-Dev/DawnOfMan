import { isInsideTile } from "./tile_edge.mjs";

const REACH = 150;
const TRIES_FOR_EACH = 60;

export const scatter = (random, { count, gap, margin, fits = () => true }) => {
  const spots = [];
  for (let attempt = 0; attempt < count * TRIES_FOR_EACH && spots.length < count; attempt++) {
    const x = random.between(-REACH, REACH);
    const y = random.between(-REACH, REACH);
    const isCrowded = spots.some((spot) => Math.hypot(spot.x - x, (spot.y - y) * 1.5) < gap);
    if (isInsideTile(x, y, margin) && fits(x, y) && !isCrowded) {
      spots.push({ x, y, random: random.fork() });
    }
  }
  return spots;
};

export const topStaysInside = (height) => (x, y) => isInsideTile(x, y - height, 12);

export const isInClearing = ({ x, y }) => Math.abs(x) < 128 && y > -88 && y < 74;

export const varied = (random, isMirrored, places) => {
  const side = isMirrored ? -1 : 1;
  return places.map(([x, y, width, height]) => ({
    x: x * side + random.between(-16, 16),
    y: y + random.between(-9, 9),
    width: width * random.between(0.82, 1.16),
    height: height * random.between(0.8, 1.16),
    random: random.fork(),
  }));
};
