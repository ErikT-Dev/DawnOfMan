import { coverOf } from "../finish/land_ground.mjs";
import { colour, SOOT } from "../paint/brush.mjs";
import { layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import {
  distanceFromOtherSides,
  distanceFromSide,
  distanceOutsideTile,
  placeBySide,
} from "../paint/tile_edge.mjs";

const WET_SAND = [112, 90, 62];
const DRY_SAND = [170, 140, 94];
const TIDE_LINE = [196, 168, 120];
const SEAWEED = [58, 56, 36];
const SHORE_GRASS = [96, 104, 54];
const SEAM = [16, 13, 11];
const SHELL = [196, 186, 164];
const PEBBLE = [98, 84, 68];
const PALE_STONE = [206, 184, 154];
const DRIFTWOOD = [134, 110, 84];
const TWIG = [122, 98, 74];
const LONGEST_ALONG = 78;

export const beachGround =
  (side) =>
  ({ x, y, noiseX, noiseY, grain, middle, light }) => {
    const outside = distanceOutsideTile(x, y);
    const calm = smoothStep(0, 26, distanceFromOtherSides(side, x, y));
    const shore = distanceFromSide(side, x, y) + 16 * (middle - 0.47) * calm;
    const seaweedLine = Math.abs(
      shore - 19 - 5 * (layeredNoise(noiseX / 30, noiseY / 26, 3) - 0.4),
    );
    const sand = mix(WET_SAND, DRY_SAND, smoothStep(5, 15, shore));
    const tide = mix(sand, TIDE_LINE, 0.55 * smoothStep(1.8, 0.4, Math.abs(shore - 14)));
    const weeds = layeredNoise(noiseX / 12 + 5, noiseY / 10 + 31, 3);
    const weedy = mix(
      tide,
      SEAWEED,
      0.8 * smoothStep(2.6, 0.6, seaweedLine) * smoothStep(0.4, 0.52, weeds),
    );
    const blades = layeredNoise(noiseX / 9 + 50, noiseY / 13 + 3, 3);
    const grassy = mix(
      weedy,
      SHORE_GRASS,
      0.55 * smoothStep(22, 30, shore) * smoothStep(0.4, 0.5, blades),
    );
    const seamed = mix(grassy, SEAM, 0.72 * smoothStep(5.5, 1.5, -outside));
    return {
      rgb: scaled(seamed, light * (0.8 + 0.4 * grain)),
      alpha: smoothStep(33, 21, shore) * coverOf(outside),
    };
  };

const pebbles = (brush, random, side) => {
  for (let index = 0; index < 34; index++) {
    const along = random.between(-LONGEST_ALONG, LONGEST_ALONG);
    const { x, y } = placeBySide(side, along, random.between(6, 23));
    const rgb = random.next() < 0.3 ? SHELL : PEBBLE;
    const size = { long: random.between(1.4, 3.6), short: random.between(1, 2.4) };
    brush.dab(x, y, size, colour(rgb, random.between(0.7, 1.2)));
  }
};

const paleStones = (brush, random, side) => {
  for (let index = 0; index < 3; index++) {
    const along = random.between(-LONGEST_ALONG, LONGEST_ALONG);
    const { x, y } = placeBySide(side, along, random.between(9, 19));
    brush.dab(x, y + 1.6, { long: 6, short: 2.6 }, colour(SOOT, 1, 0.6));
    const outline = [
      [x - 4, y + 1],
      [x - 3, y - 3],
      [x, y - 5],
      [x + 3, y - 3],
      [x + 4, y + 1],
    ];
    brush.fill(outline, colour(PALE_STONE));
  }
};

const driftwood = (brush, random, side) => {
  const along = random.between(-60, 40);
  const from = placeBySide(side, along, 14);
  const to = placeBySide(side, along + random.between(22, 34), random.between(11, 18));
  const log = (lower) => [
    [from.x, from.y + lower],
    [to.x, to.y + lower],
  ];
  const [middleX, middleY] = [(from.x + to.x) / 2, (from.y + to.y) / 2];
  brush.line(log(2), 7, colour(SOOT, 1, 0.7));
  brush.line(log(0), 4.4, colour(DRIFTWOOD));
  brush.line(
    [
      [middleX, middleY],
      [middleX + 5, middleY - 9],
    ],
    2.6,
    colour(TWIG),
  );
};

export const beachThings = (brush, random, side) => {
  pebbles(brush, random.fork(), side);
  paleStones(brush, random.fork(), side);
  if (random.next() < 0.7) {
    driftwood(brush, random.fork(), side);
  }
};

export const besideTheBeach = ({ x, y }) => smoothStep(-38, -33, distanceOutsideTile(x, y));
