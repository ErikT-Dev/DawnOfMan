import { clamp, mix, scaled, smoothStep } from "../map/paint/noise.mjs";
import { createTiledNoise } from "./tiled_noise.mjs";

export const FACE = { width: 480, height: 240 };

export const BUTTON_FACES = {
  hide: { deep: [52, 35, 22], light: [84, 57, 35], worn: [106, 76, 48] },
  ochre: { deep: [208, 136, 50], light: [234, 166, 70], worn: [246, 200, 116] },
  lavender: { deep: [144, 145, 172], light: [156, 156, 178], worn: [177, 175, 188] },
  terracotta: { deep: [206, 133, 95], light: [216, 149, 107], worn: [211, 171, 133] },
};

export const PANEL_FACE = { deep: [58, 42, 29], light: [86, 63, 43], worn: [98, 73, 50] };

const noiseAt = createTiledNoise(FACE);

const heightAt = (x, y) =>
  26 * noiseAt(x, y, { across: 9, down: 6, octaves: 4, seed: 3 }) +
  5 * noiseAt(x, y, { across: 90, down: 48, octaves: 2, seed: 17 });

export const faceColourAt = ({ deep, light, worn }) => {
  return (x, y) => {
    const slope =
      heightAt(x + 1, y) - heightAt(x - 1, y) + 1.4 * (heightAt(x, y + 1) - heightAt(x, y - 1));
    const lit = Math.max(0.8, Math.min(1.18, 1 + slope * 0.07));
    const tone = noiseAt(x, y, { across: 5, down: 4, octaves: 4, seed: 40 });
    const grain = noiseAt(x, y, { across: 70, down: 44, octaves: 3, seed: 71 });
    const base = mix(deep, light, clamp((tone - 0.25) * 2));
    const patched = mix(base, worn, 0.32 * smoothStep(0.56, 0.74, tone * 0.6 + grain * 0.4));
    return { rgb: scaled(patched, lit * (0.9 + 0.2 * grain)), alpha: 1 };
  };
};
