import { beast } from "../map/animals/beast.mjs";
import { basket } from "../map/events/basket.mjs";
import { lightning } from "../map/events/lightning.mjs";
import { rain, stormClouds } from "../map/events/storm_clouds.mjs";
import { finishPainting } from "../map/finish/finish_painting.mjs";
import { landGround } from "../map/finish/land_ground.mjs";
import { LANDS } from "../map/lands/LANDS.mjs";
import { createBrush } from "../map/paint/brush.mjs";
import { createRandom } from "../map/paint/random.mjs";
import { withFreeClearing } from "../map/paint/scatter.mjs";
import { drawThings } from "../map/paint/things.mjs";

const STAG = { kind: "stag", x: -56, y: -62, size: 0.76, isMirrored: false, rgb: [156, 84, 44] };
const FULL_BASKET = { x: 6, y: -44, width: 74, filling: "both" };
const SMALL_BASKET = { x: 66, y: -38, width: 42, filling: "few-berries" };

const frameAround = (x, y, size, scale) => ({
  width: size,
  height: size,
  centreX: size / 2 - x,
  centreY: size / 2 - y,
  scale,
});

const paintOnLand = (frame, { landName, seed, draw }) => {
  const land = LANDS[landName];
  const brush = createBrush(frame);
  const random = createRandom(seed);
  const things = land.thingsOf(random, { isCleared: true, isMirrored: false });
  drawThings(brush, withFreeClearing(things));
  draw(brush, random);
  return finishPainting(brush, {
    offset: { x: seed * 97.3, y: seed * 61.1 },
    groundAt: landGround(land.ground),
    shadowReach: () => 1,
    warmth: land.warmth,
  });
};

const paintStorm = (scale) => {
  const brush = createBrush(frameAround(0, -74, 210, scale));
  const random = createRandom(7);
  stormClouds(brush, random);
  rain(brush, random, false);
  lightning(brush, { shape: 0, x: 0, isMirrored: false });
  return finishPainting(brush, { offset: { x: 700, y: 400 }, shadowReach: () => 0 });
};

export const EVENT_SCENES = {
  inhospitable: paintStorm,
  "easy-going": (scale) =>
    paintOnLand(frameAround(-54, -77, 136, scale), {
      landName: "tundra",
      seed: 12,
      draw: (brush, random) => beast(brush, random, STAG),
    }),
  plenty: (scale) =>
    paintOnLand(frameAround(10, -74, 124, scale), {
      landName: "shrublands",
      seed: 21,
      draw: (brush, random) =>
        [SMALL_BASKET, FULL_BASKET].forEach((place) => basket(brush, random, place)),
    }),
};
