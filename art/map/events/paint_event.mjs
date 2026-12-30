import { beast } from "../animals/beast.mjs";
import { finishPainting } from "../finish/finish_painting.mjs";
import { createBrush } from "../paint/brush.mjs";
import { EVENT_FRAME, TILE_FRAME } from "../paint/frames.mjs";
import { smoothStep } from "../paint/noise.mjs";
import { createRandom } from "../paint/random.mjs";
import { distanceOutsideTile } from "../paint/tile_edge.mjs";
import { BEASTS } from "../animals/BEASTS.mjs";
import { basket, FILLINGS } from "./basket.mjs";
import { EVENT_ANIMALS } from "./EVENT_ANIMALS.mjs";
import { EVENT_EDGES, eventEdge } from "./event_edge.mjs";
import { lightning } from "./lightning.mjs";
import { rain, stormClouds } from "./storm_clouds.mjs";
import { STORMS } from "./STORMS.mjs";

const BASKET_WIDTH = 74;
const NO_WARMTH = [1, 1, 1];

const seedOf = (index) => 3000 + index;

const offsetOf = (index) => ({ x: 700 + index * 97.3, y: 400 + index * 61.1 });

const insideTheSeam = ({ x, y }) => smoothStep(0.5, 4.5, -distanceOutsideTile(x, y));

const awayFromTheEdge = ({ x, y }) => smoothStep(4, 18, -distanceOutsideTile(x, y));

const paintClouds = (index) => {
  const brush = createBrush(TILE_FRAME);
  stormClouds(brush, createRandom(seedOf(index)));
  return finishPainting(brush, {
    offset: offsetOf(index),
    shadowReach: () => 0,
    thingReach: insideTheSeam,
    warmth: NO_WARMTH,
  });
};

const paintSky = (index, storm) => {
  const brush = createBrush(TILE_FRAME);
  rain(brush, createRandom(seedOf(index)), storm.isMirrored);
  lightning(brush, storm);
  return finishPainting(brush, {
    offset: offsetOf(index),
    shadowReach: () => 0,
    thingReach: awayFromTheEdge,
  });
};

const paintAnimal = ({ kind, size, rgb }) => {
  const brush = createBrush(EVENT_FRAME);
  const y = -BEASTS[kind].feet * size;
  beast(brush, createRandom(41), { kind, x: 0, y, size, rgb, isMirrored: false });
  return finishPainting(brush, { offset: { x: 900, y: 300 }, shadowReach: () => 1 });
};

const paintBasket = (filling) => {
  const brush = createBrush(EVENT_FRAME);
  basket(brush, createRandom(43), { x: 0, y: 0, width: BASKET_WIDTH, filling });
  return finishPainting(brush, { offset: { x: 900, y: 300 }, shadowReach: () => 1 });
};

const paintEdge = (edgeColour) =>
  finishPainting(createBrush(TILE_FRAME), {
    offset: offsetOf(0),
    groundAt: eventEdge(edgeColour),
    shadowReach: () => 0,
    warmth: NO_WARMTH,
  });

export const EVENT_PAINTINGS = [
  ...STORMS.flatMap((storm, index) => [
    [`storm-${index + 1}`, () => paintClouds(index)],
    [`storm-${index + 1}-sky`, () => paintSky(index, storm)],
  ]),
  ...Object.entries(EVENT_ANIMALS).map(([name, animal]) => [name, () => paintAnimal(animal)]),
  ...Object.keys(FILLINGS).map((filling) => [`basket-${filling}`, () => paintBasket(filling)]),
  ...Object.entries(EVENT_EDGES).map(([name, edgeColour]) => [
    `event-edge-${name}`,
    () => paintEdge(edgeColour),
  ]),
];
