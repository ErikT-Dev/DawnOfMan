import { highestInsideTile, isInsideTile, widestInsideTile } from "./tile_edge.mjs";

const REACH = 150;
const TRIES_FOR_EACH = 60;
const EDGE_MARGIN = 6;
const CRAG_HALF_WIDTH = 0.57;
const CRAG_FOOT = 0.13;
const PEAK_ASIDE = 0.12;
const PEAK_HEIGHT = 1.08;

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

export const treeStaysInside =
  ({ height, halfWidth, widestAt }) =>
  (x, y) =>
    isInsideTile(x, y - height, 12) &&
    isInsideTile(Math.abs(x) + halfWidth, y - height * widestAt, EDGE_MARGIN);

export const keptInside = (place) => {
  const halfWidth = place.width * CRAG_HALF_WIDTH;
  const side = Math.sign(place.x);
  const farthest = widestInsideTile(place.y + place.height * CRAG_FOOT, EDGE_MARGIN) - halfWidth;
  const x = side * Math.min(Math.abs(place.x), Math.max(0, farthest));
  const highest = place.y + highestInsideTile(Math.abs(x) + place.width * PEAK_ASIDE, EDGE_MARGIN);
  return { ...place, x, height: Math.min(place.height, highest / PEAK_HEIGHT) };
};

export const isInClearing = ({ x, y }) => Math.abs(x) < 108 && y > -88 && y < 74;

export const withFreeClearing = (things) =>
  things.filter(({ spot, leavesTheClearing }) => leavesTheClearing !== true || !isInClearing(spot));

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
