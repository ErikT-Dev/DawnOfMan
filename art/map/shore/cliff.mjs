import { coverOf } from "../finish/land_ground.mjs";
import { clamp, layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import { distanceFromSide, distanceOutsideTile, placeBySide, SIDES } from "../paint/tile_edge.mjs";
import { HALF_WIDTH } from "../paint/frames.mjs";

const HEIGHT = 21;
const LIT_ROCK = [122, 90, 58];
const FOOT = [44, 33, 26];
const PALE_LAYER = [150, 114, 76];
const DARK_LAYER = [58, 42, 31];
const JOINT = [20, 15, 12];
const WET_MOSS = [38, 52, 36];
const NOTHING = { rgb: FOOT, alpha: 0 };

export const hasCliff = (side) => SIDES[side].startsWith("north");

export const cliffGround = (side) => {
  const land = placeBySide(side, 0, -HALF_WIDTH);
  return ({ x, y, noiseX, noiseY, grain, middle, light }) => {
    const alpha =
      coverOf(distanceOutsideTile(x, y)) *
      coverOf(distanceOutsideTile(x - land.x, y - HEIGHT - land.y));
    if (alpha === 0) {
      return NOTHING;
    }
    const down = distanceFromSide(side, x, y);
    const depth = clamp(down / 18);
    const layer = Math.sin(down * 1.15 + 5 * middle) > 0.25 ? PALE_LAYER : DARK_LAYER;
    const crack = Math.abs(layeredNoise(noiseX / 13 + 7, noiseY / 60, 3) - 0.44);
    const rock = mix(mix(LIT_ROCK, FOOT, depth), layer, 0.34 * (1 - depth * 0.6));
    const jointed = mix(rock, JOINT, 0.75 * smoothStep(0.035, 0.006, crack));
    const mossy = mix(jointed, WET_MOSS, 0.6 * smoothStep(0.72, 0.95, depth));
    return { rgb: scaled(mossy, (0.62 + 0.76 * grain) * light), alpha };
  };
};
