import { keptInside, scatter, varied } from "../paint/scatter.mjs";
import { specks, tuft } from "./plants.mjs";
import { boulder, crag } from "./rocks.mjs";

const CRAG_ROCK = [149, 127, 100];
const BOULDER_ROCK = [138, 122, 99];
const DRY_GRASS = [163, 128, 67];
const LOW_GRASS = [145, 122, 72];
const HEATHER = [126, 76, 112];

const CRAGS = [
  [-58, -34, 128, 84],
  [48, -44, 142, 104],
  [-4, -10, 104, 58],
  [98, 0, 74, 44],
  [-106, 8, 62, 34],
];
const CRAGS_AROUND_A_CLEARING = [
  [-122, 0, 60, 52],
  [122, -4, 62, 56],
  [-112, 42, 48, 32],
];

const crags = (random, { isCleared, isMirrored }) =>
  varied(random, isMirrored, isCleared ? CRAGS_AROUND_A_CLEARING : CRAGS)
    .map((place) =>
      keptInside({ ...place, width: place.width * 0.86, height: place.height * 0.72 }),
    )
    .map((place) => ({
      y: place.y,
      spot: place,
      draw: (brush) => crag(brush, place.random, { ...place, rgb: CRAG_ROCK }),
    }));

const heather = (random) =>
  scatter(random, {
    count: 46,
    gap: 15,
    margin: 18,
    fits: (x, y) => y > -30 || Math.abs(x) > 70,
  }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) => {
      const height = spot.random.between(8, 13);
      tuft(brush, spot.random, { ...spot, height, blades: 4, rgb: DRY_GRASS });
      specks(brush, spot.random, {
        x: spot.x,
        y: spot.y - 7,
        count: 6,
        reach: [7, 4],
        size: [2.3, 1.8],
        rgb: HEATHER,
      });
    },
  }));

const boulders = (random) =>
  scatter(random, {
    count: 9,
    gap: 34,
    margin: 26,
    fits: (x, y) => y > 20 && Math.abs(x) > 34,
  }).map((spot) => ({
    y: spot.y,
    spot,
    leavesTheClearing: true,
    draw: (brush) =>
      boulder(brush, spot.random, {
        ...spot,
        width: spot.random.between(13, 27),
        rgb: BOULDER_ROCK,
      }),
  }));

const grass = (random) =>
  scatter(random, { count: 16, gap: 20, margin: 20, fits: (_, y) => y > 8 }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) => tuft(brush, spot.random, { ...spot, height: 12, blades: 5, rgb: LOW_GRASS }),
  }));

export const highlands = {
  ground: {
    dark: [103, 82, 54],
    light: [162, 131, 85],
    patches: { rgb: [101, 87, 57], strength: 0.6 },
  },
  thingsOf: (random, look) => {
    const [forCrags, forPlants] = [random.fork(), random.fork()];
    return [
      ...crags(forCrags, look),
      ...heather(forPlants),
      ...boulders(forPlants),
      ...grass(forPlants),
    ];
  },
};
