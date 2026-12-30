import { clamp, layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import { distanceOutsideTile } from "../paint/tile_edge.mjs";

const SEAM = [16, 13, 11];
const DEEP_POOL = [20, 30, 30];
const POOL = [48, 78, 82];

const OVERLAP = 0.7;

export const coverOf = (outside) => smoothStep(OVERLAP + 0.35, OVERLAP - 0.35, outside);

const withPatches = (rgb, patches, x, y) =>
  patches === null
    ? rgb
    : mix(
        rgb,
        patches.rgb,
        patches.strength * smoothStep(0.5, 0.6, layeredNoise(x / 50 + 8, y / 40 + 41, 4)),
      );

export const landGround =
  ({ dark, light: pale, patches, isMottled = false }) =>
  (place) => {
    const { x, y, noiseX, noiseY, grain, middle, light, pool, poolAbove } = place;
    const outside = distanceOutsideTile(x, y);
    const alpha = coverOf(outside);
    if (alpha === 0) {
      return { rgb: SEAM, alpha };
    }
    const broad = layeredNoise(noiseX / 150 + 30, noiseY / 120 + 60, 4);
    const tone = clamp((middle - 0.3) * 1.5 + (broad - 0.45) * 0.9);
    const shades = isMottled ? 0.86 + 0.3 * middle : 1;
    const soil = scaled(withPatches(mix(dark, pale, tone), patches, noiseX, noiseY), shades);
    const water = mix(DEEP_POOL, POOL, poolAbove * clamp(0.35 + middle));
    const roughness = light * (0.8 + 0.4 * grain);
    const brightness = roughness * (1 - pool) + pool * (0.92 + 0.1 * light);
    const seam = smoothStep(5.5, 1.5, -outside) * 0.72;
    return { rgb: scaled(mix(mix(soil, water, pool), SEAM, seam), brightness), alpha };
  };
