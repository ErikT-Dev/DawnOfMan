import { layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import { distanceOutsideTile } from "../paint/tile_edge.mjs";
import { coverOf } from "./land_ground.mjs";

const WATER = [24, 55, 71];
const DEEPER_WATER = [18, 40, 54];
const RIPPLE = [84, 124, 134];
const SEAM = [12, 26, 34];

export const seaGround = ({ x, y, noiseX, noiseY, grain, light }) => {
  const outside = distanceOutsideTile(x, y);
  const broad = layeredNoise(noiseX / 150 + 30, noiseY / 120 + 60, 4);
  const deep = mix(WATER, DEEPER_WATER, 0.7 * smoothStep(0.4, 0.56, broad));
  const wave = Math.abs(layeredNoise(noiseX / 120 + 9, noiseY / 21 + 1.6 * broad, 3) - 0.45);
  const rippled = mix(deep, RIPPLE, 0.22 * smoothStep(0.03, 0.003, wave));
  const seamed = mix(rippled, SEAM, 0.38 * smoothStep(3, 1.2, -outside));
  const brightness = (0.72 + 0.55 * broad) * (0.82 + 0.18 * light) * (0.94 + 0.12 * grain);
  return { rgb: scaled(seamed, brightness), alpha: coverOf(outside) };
};
