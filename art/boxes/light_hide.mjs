import { createTiledNoise } from "../button-panels/tiled_noise.mjs";
import { clamp, mix, scaled, smoothStep } from "../map/paint/noise.mjs";

const SLICE = 64;
const MIDDLE = { width: 220, height: 176 };
const CORNER = 16;
const LEAST_INSET = 7;
const WAVE = 9;
const INK = [17, 11, 8];

export const LIGHT_HIDE = { width: MIDDLE.width + 2 * SLICE, height: MIDDLE.height + 2 * SLICE };

const CARD = { deep: [172, 134, 90], light: [212, 174, 124], worn: [236, 208, 162] };
const PALE = { deep: [208, 178, 132], light: [236, 212, 168], worn: [248, 230, 192] };

export const LIGHT_HIDES = {
  "light-hide": { seed: 0, colours: CARD },
  "light-hide-2": { seed: 57, colours: CARD },
  "light-hide-3": { seed: 128, colours: CARD },
  "pale-card": { seed: 0, colours: PALE },
  "pale-card-2": { seed: 57, colours: PALE },
  "pale-card-3": { seed: 128, colours: PALE },
};

const noiseAt = createTiledNoise(MIDDLE);

const distanceToEdge = (x, y) => {
  const across = Math.abs(x - LIGHT_HIDE.width / 2) - LIGHT_HIDE.width / 2 + LEAST_INSET + CORNER;
  const down = Math.abs(y - LIGHT_HIDE.height / 2) - LIGHT_HIDE.height / 2 + LEAST_INSET + CORNER;
  const outside = Math.hypot(Math.max(across, 0), Math.max(down, 0));
  return CORNER - outside - Math.min(Math.max(across, down), 0);
};

export const lightHideColourAt = ({ seed, colours: { deep, light, worn } }) => {
  const layer = (across, down, octaves, from) => (x, y) =>
    noiseAt(x, y, { across, down, octaves, seed: seed + from });
  const wave = layer(7, 8, 2, 5);
  const ripple = layer(28, 22, 2, 60);
  const swell = layer(5, 5, 4, 3);
  const pores = layer(73, 59, 2, 17);
  const grainAt = layer(69, 55, 3, 71);
  const patches = layer(3, 4, 4, 40);

  const insideAt = (x, y) =>
    distanceToEdge(x, y) -
    WAVE * (0.76 * wave(x, y) - 0.4) -
    WAVE * 0.55 * (0.76 * ripple(x, y) - 0.4);
  const heightAt = (x, y) =>
    5 * Math.sqrt(clamp(insideAt(x, y) / 9)) + 8.6 * swell(x, y) + 0.9 * pores(x, y);

  return (x, y) => {
    const inside = insideAt(x, y);
    const patch = 0.96 * patches(x, y);
    const grain = 0.88 * grainAt(x, y);
    const slope =
      0.16 * (heightAt(x + 1, y) - heightAt(x - 1, y)) +
      0.24 * (heightAt(x, y + 1) - heightAt(x, y - 1));
    const lit = Math.max(0.55, Math.min(1.5, 1 + slope));
    const calm = smoothStep(1, 16 + 46 * clamp((patch - 0.22) * 1.9), inside);
    const even = 0.62 + 0.38 * smoothStep(0, 58, inside - (patch - 0.47) * 60);
    const tone = clamp((patch - 0.28) * 2.2);
    const base = mix(deep, light, tone + (0.84 + 0.14 * tone - tone) * even);
    const rim = 0.5 * smoothStep(6.5, 3.6, inside) * smoothStep(0.25, 0.5, grain + 0.1);
    const rough = lit * (0.82 + 0.4 * grain);
    const smooth = (1 + (lit - 1) * 0.26) * (0.975 + 0.07 * grain);
    const hide = scaled(mix(base, worn, rim), rough + (smooth - rough) * calm);
    const ink = 0.92 * smoothStep(3.4, 1.8, inside);
    return { rgb: mix(hide, INK, ink), alpha: smoothStep(-0.6, 0.6, inside) };
  };
};
