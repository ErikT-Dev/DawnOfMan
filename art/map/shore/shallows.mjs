import { coverOf } from "../finish/land_ground.mjs";
import { over } from "../finish/surface.mjs";
import { layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import {
  distanceFromOtherSides,
  distanceFromSide,
  distanceOutsideTile,
} from "../paint/tile_edge.mjs";

const SANDY_WATER = [128, 134, 104];
const SHALLOW_WATER = [62, 114, 112];
const WEED_BED = [26, 58, 48];
const SAND_BED = [126, 138, 112];
const SUN_NET = [150, 186, 172];
const FOAM = [212, 220, 204];
const WAVE_FOAM = [186, 204, 190];
const DEPTH_REACH = 150;
const WAVES = [
  { from: 21, width: 3.4, strength: 0.7 },
  { from: 42, width: 2.6, strength: 0.5 },
  { from: 68, width: 2.2, strength: 0.34 },
];

const waterOver = ({ noiseX, noiseY, middle }, distance, broad) => {
  const bed = layeredNoise(noiseX / 34 + 60, noiseY / 24 + 15, 5);
  const near = smoothStep(14, 40, distance) * smoothStep(118, 70, distance);
  const net = Math.abs(
    layeredNoise(noiseX / 25 + 2.2 * middle, noiseY / 16 + 2.2 * broad, 3) - 0.44,
  );
  const clear = mix(SANDY_WATER, SHALLOW_WATER, smoothStep(2, 34, distance));
  const weedy = mix(clear, WEED_BED, 0.62 * near * smoothStep(0.52, 0.62, bed));
  const sandy = mix(
    weedy,
    SAND_BED,
    0.34 * smoothStep(0.42, 0.34, bed) * smoothStep(100, 40, distance),
  );
  const sunny = smoothStep(0.03, 0.004, net) * smoothStep(6, 22, distance);
  return mix(sandy, SUN_NET, 0.3 * sunny * smoothStep(96, 40, distance));
};

const foamAt = ({ x, y, noiseX, noiseY, grain, middle }, distance, broad, calm) => {
  const edge = smoothStep(10 + 7 * (middle - 0.3), 1, distance);
  const broken = smoothStep(0.24, 0.5, grain + (middle - 0.47) * 0.5);
  const alongTheShore = { rgb: FOAM, alpha: 0.82 * edge * broken };
  const waves = WAVES.map(({ from, width, strength }) => {
    const swing = (from * 0.5 + 8) * Math.sin(y / 23 + x / 41 + from) * (0.35 + broad);
    const line = Math.abs(distance - from - calm * swing);
    const gaps = smoothStep(0.4, 0.5, layeredNoise(noiseX / 34 + from, noiseY / 22, 3) + 0.01);
    const chalk = smoothStep(0.2, 0.42, grain);
    return { rgb: WAVE_FOAM, alpha: strength * smoothStep(width, 0.6, line) * gaps * chalk };
  });
  return [alongTheShore, ...waves].reduce(over);
};

export const shallowsGround = (side) => (place) => {
  const { x, y, noiseX, noiseY, grain, middle, light } = place;
  const calm = smoothStep(0, 30, distanceFromOtherSides(side, x, y));
  const distance = distanceFromSide(side, x, y) + 16 * (middle - 0.47) * calm;
  const broad = layeredNoise(noiseX / 150 + 30, noiseY / 120 + 60, 4);
  const depth = distance / DEPTH_REACH + (middle - 0.5) * 0.55 * calm;
  const brightness = (0.72 + 0.55 * broad) * (0.82 + 0.18 * light) * (0.94 + 0.12 * grain);
  const water = {
    rgb: scaled(waterOver(place, distance, broad), brightness),
    alpha: 1 - smoothStep(0.26, 0.84, depth),
  };
  const painted = over(foamAt(place, distance, broad, calm), water);
  return { rgb: painted.rgb, alpha: painted.alpha * coverOf(distanceOutsideTile(x, y)) };
};
