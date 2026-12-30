import { createRandom } from "../map/paint/random.mjs";

const SEED = 8;
const STEP = 14;
const WEAR = 5;
const RIM = 3;
const RIM_COLOUR = "#120a06";

const wornSide = (random, from, to) => {
  const steps = Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / STEP);
  return Array.from({ length: steps }, (_, index) => {
    const along = index / steps;
    return [0, 1].map((axis) =>
      (from[axis] + (to[axis] - from[axis]) * along + random.between(-WEAR, WEAR) / 2).toFixed(1),
    );
  });
};

const wornOutline = (width, height) => {
  const random = createRandom(SEED);
  const inset = WEAR / 2 + RIM;
  const corners = [
    [inset, inset],
    [width - inset, inset],
    [width - inset, height - inset],
    [inset, height - inset],
  ];
  const points = corners.flatMap((corner, index) =>
    wornSide(random, corner, corners[(index + 1) % corners.length]),
  );
  return `M${points.map((point) => point.join(" ")).join("L")}Z`;
};

const drawn = (width, height, look) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path d="${wornOutline(width, height)}" stroke-linejoin="round" stroke-width="${2 * RIM}" ${look}/></svg>`,
  );

export const wornShape = (width, height) => drawn(width, height, 'fill="#fff" stroke="#fff"');

export const wornRim = (width, height) =>
  drawn(width, height, `fill="none" stroke="${RIM_COLOUR}"`);
