import { clamp, mix, scaled, smoothStep } from "../map/paint/noise.mjs";
import { createTiledNoise } from "./tiled_noise.mjs";

const SLICE = 36;
const MIDDLE = { width: 180, height: 108 };
const CORNER = 30;
const LEAST_INSET = 0.5;
const WAVE = 8;

export const EDGE = { width: MIDDLE.width + 2 * SLICE, height: MIDDLE.height + 2 * SLICE };

const BUTTON_BAND = { ink: [12, 7], line: [6, 8, 14, 17] };

export const BUTTON_EDGES = {
  hide: { ink: [20, 12, 8], line: null, glint: [196, 150, 98], band: BUTTON_BAND },
  ochre: { ink: [40, 22, 9], line: null, glint: [255, 226, 156], band: BUTTON_BAND },
  chosen: {
    ink: [20, 12, 8],
    line: [244, 190, 88],
    glint: [196, 150, 98],
    band: BUTTON_BAND,
  },
};

const BOX_BAND = { ink: [11, 7], line: [6, 8, 13, 16] };

export const BOX_EDGES = {
  soot: { ink: [15, 11, 8], line: [104, 86, 62], glint: null, band: BOX_BAND },
  gold: { ink: [15, 11, 8], line: [244, 190, 88], glint: null, band: BOX_BAND },
};

export const PANEL_EDGE = {
  ink: [22, 16, 11],
  line: [142, 122, 96],
  glint: [176, 154, 124],
  band: { ink: [5, 2], line: [2, 4, 5, 9] },
};

const noiseAt = createTiledNoise(MIDDLE);

const insideAt = (x, y) => {
  const across = Math.abs(x - EDGE.width / 2) - (EDGE.width / 2 - CORNER);
  const down = Math.abs(y - EDGE.height / 2) - (EDGE.height / 2 - CORNER);
  const outside =
    Math.hypot(Math.max(across, 0), Math.max(down, 0)) +
    Math.min(Math.max(across, down), 0) -
    CORNER;
  const wave =
    0.72 * noiseAt(x, y, { across: 5, down: 3, octaves: 2, seed: 5 }) +
    0.28 * noiseAt(x, y, { across: 20, down: 12, octaves: 2, seed: 60 });
  return -outside - LEAST_INSET - WAVE * clamp((wave - 0.2) / 0.6);
};

const reliefAt = (x, y) => 9 * Math.sqrt(clamp((insideAt(x, y) - 3) / 24));

const over = (above, below) => {
  const alpha = above.alpha + below.alpha * (1 - above.alpha);
  const share = alpha === 0 ? 0 : above.alpha / alpha;
  return { rgb: mix(below.rgb, above.rgb, share), alpha };
};

export const edgeColourAt = ({ ink, line, glint, band }) => {
  return (x, y) => {
    const inside = insideAt(x, y);
    const grain = noiseAt(x, y, { across: 45, down: 27, octaves: 2, seed: 90 });
    const slope =
      reliefAt(x + 1, y) - reliefAt(x - 1, y) + 1.6 * (reliefAt(x, y + 1) - reliefAt(x, y - 1));
    const fade = smoothStep(34, 14, inside);
    const light =
      glint === null
        ? { rgb: ink, alpha: 0 }
        : slope > 0
          ? { rgb: glint, alpha: clamp(slope * 0.42) * fade * (0.45 + 0.7 * grain) }
          : { rgb: [0, 0, 0], alpha: clamp(-slope * 0.5) * fade };
    const rough = inside + 5 * (grain - 0.5);
    const border = { rgb: scaled(ink, 0.7 + 0.6 * grain), alpha: smoothStep(...band.ink, rough) };
    const strokes = smoothStep(0.24, 0.42, grain);
    const [start, full, thinner, end] = band.line;
    const stroke = smoothStep(start, full, rough) * smoothStep(end, thinner, rough) * strokes;
    const drawn = over(border, light);
    const withLine =
      line === null ? drawn : over({ rgb: scaled(line, 0.75 + 0.5 * grain), alpha: stroke }, drawn);
    return { rgb: withLine.rgb, alpha: withLine.alpha * smoothStep(-0.6, 0.6, inside) };
  };
};
