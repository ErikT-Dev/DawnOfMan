import { fill } from "./paint.mjs";

const STEPS = 8;
const short = (value) => value.toFixed(1);

const between = (a, b, c, d, t) =>
  0.5 *
  (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);

const curved = (points, isClosed) => {
  const last = points.length - 1;
  const at = (k) =>
    points[isClosed ? (k + points.length) % points.length : Math.min(last, Math.max(0, k))];
  const pieces = isClosed ? points.length : last;
  const steps = Array.from({ length: pieces * STEPS }, (unused, step) => {
    const k = Math.floor(step / STEPS);
    const t = (step % STEPS) / STEPS;
    return at(k).map((value, axis) =>
      between(at(k - 1)[axis], value, at(k + 1)[axis], at(k + 2)[axis], t),
    );
  });
  return isClosed ? steps : [...steps, points[last]];
};

const path = (points) => `M${points.map(([x, y]) => `${short(x)} ${short(y)}`).join("L")}`;

export const line = (points) => path(curved(points, false));
export const shape = (points) => `${path(curved(points, true))}Z`;

export const limb = (points, colour) => {
  const spine = curved(points, false);
  const sides = spine.map(([x, y, width], k) => {
    const [fromX, fromY] = spine[Math.max(0, k - 1)];
    const [toX, toY] = spine[Math.min(spine.length - 1, k + 1)];
    const length = Math.hypot(toX - fromX, toY - fromY) || 1;
    const across = [
      (-(toY - fromY) / length) * (width / 2),
      ((toX - fromX) / length) * (width / 2),
    ];
    return { left: [x + across[0], y + across[1]], right: [x - across[0], y - across[1]] };
  });
  const outline = [...sides.map(({ left }) => left), ...sides.map(({ right }) => right).reverse()];
  const ends = [spine[0], spine[spine.length - 1]]
    .map(
      ([x, y, width]) =>
        `<circle cx="${short(x)}" cy="${short(y)}" r="${short(width / 2)}" fill="${colour}"/>`,
    )
    .join("");
  return fill(`${path(outline)}Z`, colour) + ends;
};
export const limbs = (list, colour) => list.map((points) => limb(points, colour)).join("");

let areas = 0;
export const within = (area, paint) => {
  areas += 1;
  return `<defs><mask id="in${areas}" style="mask-type:alpha">${area}</mask></defs><g mask="url(#in${areas})">${paint}</g>`;
};

export const placed = (x, y, size, turn, art, flip = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size * flip} ${size})">${art}</g>`;

export const around = (count, x, y, rx, ry, from = 0, to = Math.PI * 2) =>
  Array.from({ length: count }, (unused, k) => {
    const angle = from + ((to - from) * k) / count;
    return [x + rx * Math.cos(angle), y + ry * Math.sin(angle)];
  });
