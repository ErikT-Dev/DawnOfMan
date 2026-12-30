const STEPS = 10;

export const between = (before, from, to, after, t) =>
  0.5 *
  (2 * from +
    (to - before) * t +
    (2 * before - 5 * from + 4 * to - after) * t * t +
    (3 * from - before - 3 * to + after) * t ** 3);

const roundedPart = (corners, t) =>
  [0, 1].map((axis) => between(...corners.map((corner) => corner[axis]), t));

const pointsAlong = (cornerAt, parts) =>
  Array.from({ length: parts * STEPS }, (_, index) => {
    const part = Math.floor(index / STEPS);
    const corners = [part - 1, part, part + 1, part + 2].map(cornerAt);
    return roundedPart(corners, (index % STEPS) / STEPS);
  });

export const closedCurve = (points) => {
  const { length } = points;
  return pointsAlong((index) => points[(index + length) % length], length);
};

export const openCurve = (points) => {
  const last = points.length - 1;
  const cornerAt = (index) => points[Math.max(0, Math.min(last, index))];
  return [...pointsAlong(cornerAt, last), points[last]];
};
