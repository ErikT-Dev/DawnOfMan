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
  lavender: { ink: [20, 22, 26], line: null, glint: [199, 196, 203], band: BUTTON_BAND },
  terracotta: { ink: [34, 19, 15], line: null, glint: [217, 194, 161], band: BUTTON_BAND },
  chosen: {
    ink: [20, 12, 8],
    line: [244, 190, 88],
    glint: [196, 150, 98],
    band: BUTTON_BAND,
  },
  pale: {
    ink: [23, 15, 10],
    line: null,
    glint: [255, 243, 214],
    shade: [112, 74, 36],
    band: { ink: [10, 6], line: BUTTON_BAND.line },
  },
};

const BOX_BAND = { ink: [11, 7], line: [6, 8, 13, 16] };
const FREE_BAND = { ink: null, line: [4, 6, 9, 12] };
const WORN_LINE = { across: 45, down: 27, seed: 90, gap: [0.24, 0.42] };
const BROKEN_LINE = { across: 7, down: 4, seed: 31, gap: [0.46, 0.56] };
const BLACK = [0, 0, 0];
const NOTHING = { rgb: BLACK, alpha: 0 };

export const BOX_EDGES = {
  soot: { ink: [15, 11, 8], line: [104, 86, 62], glint: null, band: BOX_BAND },
  gold: { ink: [15, 11, 8], line: [244, 190, 88], glint: null, band: BOX_BAND },
  free: {
    ink: [15, 11, 8],
    line: [150, 122, 88],
    glint: null,
    band: FREE_BAND,
    strokes: BROKEN_LINE,
  },
};

export const PANEL_EDGE = {
  ink: [22, 16, 11],
  line: [146, 116, 82],
  glint: [168, 132, 94],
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

export const edgeColourAt = ({ ink, line, glint, shade = BLACK, band, strokes = WORN_LINE }) => {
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
          : { rgb: shade, alpha: clamp(-slope * 0.5) * fade };
    const rough = inside + 5 * (grain - 0.5);
    const border =
      band.ink === null
        ? NOTHING
        : { rgb: scaled(ink, 0.7 + 0.6 * grain), alpha: smoothStep(...band.ink, rough) };
    const { across, down, seed, gap } = strokes;
    const drawnThere = smoothStep(...gap, noiseAt(x, y, { across, down, octaves: 2, seed }));
    const [start, full, thinner, end] = band.line;
    const stroke = smoothStep(start, full, rough) * smoothStep(end, thinner, rough) * drawnThere;
    const drawn = over(border, light);
    const withLine =
      line === null ? drawn : over({ rgb: scaled(line, 0.75 + 0.5 * grain), alpha: stroke }, drawn);
    return { rgb: withLine.rgb, alpha: withLine.alpha * smoothStep(-0.6, 0.6, inside) };
  };
};
