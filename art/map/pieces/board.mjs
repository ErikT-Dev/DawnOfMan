import { clamp, layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import { over, pictureOf, pixelsOf } from "../finish/surface.mjs";
import { createBrush } from "../paint/brush.mjs";
import { BORDER, boardOffsetOf, boardShapeOf, castShadowOf } from "./board_shape.mjs";

const HIDE_DARK = [172, 132, 86];
const HIDE_LIGHT = [212, 172, 120];
const HIDE_PALE = [232, 202, 154];
const HIDE_WORN = [120, 82, 48];
const DISCS = [
  { x: -38, colour: "#e2d2a8" },
  { x: 38, colour: "#17100b" },
];
const MARK_TINT = [0.98, 0.93, 0.84];
const DISC_Y = -27;
const MIDDLE_LINE_Y = 1;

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
  const offset = boardOffsetOf(random);
  const brush = createBrush(frame);
  DISCS.forEach((disc) => daub(brush, random, disc));
  middleLine(brush, random);
  const marks = pixelsOf(brush.layers.things);
  const { outside, lightAt } = boardShapeOf(frame, offset);
  const shadowAt = castShadowOf(frame, brush, 0);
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
    return over(board, shadowAt(index));
  });
};
