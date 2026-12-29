import { WALL_SIZE } from "../WALL_SIZE.mjs";
import { lightAt } from "./light.mjs";
import { createRock, rockColourAt, slopeAt } from "./rock.mjs";
import { paintedOver } from "./worn_paint.mjs";

const { width, height } = WALL_SIZE;
const BRIGHTEST = 0.86;

const exposed = (value) => Math.min(255, (255 * (1 - Math.exp(-1.55 * value))) / BRIGHTEST);

export const finishWall = (layers, tone) => {
  const { heights, grains, cracks } = createRock();
  const pixels = Buffer.alloc(width * height * 3);
  for (let index = 0; index < heights.length; index++) {
    const x = index % width;
    const y = Math.floor(index / width);
    const light = lightAt(x, y, slopeAt(heights, x, y), tone);
    const spot = { x, y, rockGrain: grains[index] };
    const colour = paintedOver(rockColourAt(x, y, tone), spot, layers, tone);
    const dark = 1 - 0.75 * cracks[index] * tone.crackDepth;
    colour.forEach((value, channel) => {
      const lit = (value / 255) * light * tone.glow[channel] * dark * 1.25;
      pixels[index * 3 + channel] = exposed(lit);
    });
  }
  return pixels;
};
