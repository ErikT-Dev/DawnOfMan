import { clamp, layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import { blurred, over, pictureOf, pixelsOf } from "../finish/surface.mjs";
import { createBrush } from "../paint/brush.mjs";

const HALF_WIDTH = 100;
const HALF_HEIGHT = 60;
const CORNER = 15;
const HIDE_DARK = [172, 132, 86];
const HIDE_LIGHT = [212, 172, 120];
const HIDE_PALE = [232, 202, 154];
const HIDE_WORN = [120, 82, 48];
const BORDER = [38, 22, 13];
const DISCS = [
  { x: -38, colour: "#e2d2a8" },
  { x: 38, colour: "#17100b" },
];
const MARK_TINT = [0.98, 0.93, 0.84];
const DISC_Y = -27;
const MIDDLE_LINE_Y = 1;
const SHADOW = { aside: 3, down: 5, blur: 4, strength: 0.69 };

const daub = (brush, random, { x, colour }) => {
  const [first, second] = [random.between(0, 6), random.between(0, 6)];
  const outline = Array.from({ length: 40 }, (_, index) => {
    const angle = (index / 40) * 2 * Math.PI;
    const reach = 1 + 0.06 * Math.sin(angle * 3 + first) + 0.045 * Math.sin(angle * 7 + second);
    return [x + Math.cos(angle) * 25 * reach, DISC_Y + Math.sin(angle) * 24 * reach];
  });
  brush.fill(outline, colour);
};

const middleLine = (brush, random) => {
  const line = [];
  for (let x = -91; x <= 91; x += 7) {
    line.push([x, MIDDLE_LINE_Y + 1.6 * Math.sin(x / 17) + random.between(0, 1.2)]);
  }
  brush.line(line, 2, "rgba(26,17,11,.7)");
};

const outsideOf = (x, y, offset) => {
  const across = Math.abs(x) - (HALF_WIDTH - 5 - CORNER);
  const down = Math.abs(y) - (HALF_HEIGHT - 4 - CORNER);
  const outside =
    Math.hypot(Math.max(across, 0), Math.max(down, 0)) + Math.min(Math.max(across, down), 0);
  const wave =
    13 * (layeredNoise(x / 32 + offset, y / 32 + 5, 3) - 0.44) +
    6 * (layeredNoise(x / 5.7 + offset, y / 5.7 + 9, 3) - 0.44);
  return outside - CORNER + wave * 0.8;
};

const shapeOf = ({ width, height, centreX, centreY, scale }, offset) => {
  const columns = width * scale;
  const rows = height * scale;
  const outside = new Float32Array(columns * rows);
  const relief = new Float32Array(columns * rows);
  for (let index = 0; index < outside.length; index++) {
    const x = (index % columns) / scale - centreX;
    const y = Math.floor(index / columns) / scale - centreY;
    outside[index] = outsideOf(x, y, offset);
    const rise = clamp(-outside[index] / 4);
    relief[index] =
      5 * Math.sqrt(1 - (1 - rise) ** 2) +
      5 * layeredNoise(x / 11.3 + offset, y / 9.3, 5) +
      1.6 * layeredNoise(x / 1.7, y / 1.7 + offset, 2);
  }
  const lightAt = (index) => {
    const across = (relief[index + 1] ?? 0) - (relief[index - 1] ?? 0);
    const down = (relief[index + columns] ?? 0) - (relief[index - columns] ?? 0);
    return Math.max(0.42, Math.min(1.55, 1 + (across * 0.42 + down * 0.55) * 0.42));
  };
  return { outside, lightAt };
};

const hideAt = ({ y, middle, grain, outside }, tribeColour) => {
  const lower = smoothStep(-2, 3, y + 5 * (middle - 0.47));
  const tone = clamp((middle - 0.3) * 2.3);
  const hide = mix(mix(HIDE_DARK, HIDE_LIGHT, tone), HIDE_PALE, lower * 0.62);
  const worn = mix(hide, HIDE_WORN, smoothStep(-12, -4, outside) * 0.45);
  if (tribeColour === null) {
    return worn;
  }
  const cover = (1 - lower) * smoothStep(-2.5, -6, outside + 6 * (grain - 0.4));
  const chalk = smoothStep(0.14, 0.3, grain) * (0.82 + 0.18 * smoothStep(0.3, 0.5, middle));
  return mix(worn, scaled(tribeColour, 0.78 + 0.5 * middle), cover * chalk);
};

export const paintBoard = (frame, random, tribeColour) => {
  const { width, centreX, centreY, scale } = frame;
  const columns = width * scale;
  const offset = random.between(10, 90);
  const brush = createBrush(frame);
  DISCS.forEach((disc) => daub(brush, random, disc));
  middleLine(brush, random);
  const marks = pixelsOf(brush.layers.things);
  const { outside, lightAt } = shapeOf(frame, offset);
  const cast = brush.layers.shade;
  cast.fillRect(-HALF_WIDTH + 5 + SHADOW.aside, -HALF_HEIGHT + 4 + SHADOW.down, 190, 112);
  const shadow = pixelsOf(blurred(cast, SHADOW.blur * scale));
  return pictureOf(frame, (column, row) => {
    const index = row * columns + column;
    const x = column / scale - centreX;
    const y = row / scale - centreY;
    const grain = layeredNoise(x / 2.3 + offset, y / 2 + 50, 3);
    const middle = layeredNoise(x / 20 + offset, y / 16 + 3, 5);
    const rim = outside[index];
    const mark = {
      rgb: scaled(
        MARK_TINT.map((tint, part) => marks[index * 4 + part] * tint),
        0.8 + 0.42 * grain,
      ),
      alpha: (marks[index * 4 + 3] / 255) * (0.5 + 0.5 * smoothStep(0.17, 0.3, grain)),
    };
    const hide = { rgb: hideAt({ y, middle, grain, outside: rim }, tribeColour), alpha: 1 };
    const border = smoothStep(-5.2, -3.8, rim + 1.6 * (grain - 0.4)) * 0.95;
    const painted = mix(over(mark, hide).rgb, BORDER, border);
    const worn = 1 - 0.45 * smoothStep(-2.2, -0.2, rim);
    const board = {
      rgb: scaled(painted, lightAt(index) * (0.86 + 0.3 * grain) * worn),
      alpha: smoothStep(0.5, -0.5, rim),
    };
    const below = { rgb: [0, 0, 0], alpha: (shadow[index * 4 + 3] / 255) * SHADOW.strength };
    return over(board, below);
  });
};
