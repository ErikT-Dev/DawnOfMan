import { over, pictureOf } from "../finish/surface.mjs";
import { createBrush } from "../paint/brush.mjs";
import { layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import { BORDER, boardOffsetOf, boardShapeOf, castShadowOf } from "./board_shape.mjs";

const LOWERED = 15;
const HIDDEN_ABOVE = 20;

export const EVENT_STRIPS = {
  inhospitable: [112, 88, 164],
  "easy-going": [212, 229, 240],
  plenty: [126, 164, 68],
};

export const paintEventStrip = (frame, random, stripColour) => {
  const { width, centreX, centreY, scale } = frame;
  const columns = width * scale;
  const offset = boardOffsetOf(random);
  const { outside, lightAt } = boardShapeOf(frame, offset, LOWERED);
  const shadowAt = castShadowOf(frame, createBrush(frame), LOWERED);
  return pictureOf(frame, (column, row) => {
    const index = row * columns + column;
    const x = column / scale - centreX;
    const y = row / scale - centreY;
    if (y < HIDDEN_ABOVE) {
      return { rgb: [0, 0, 0], alpha: 0 };
    }
    const grain = layeredNoise(x / 2.3 + offset, y / 2 + 50, 3);
    const middle = layeredNoise(x / 20 + offset, y / 16 + 3, 5);
    const rim = outside[index];
    const border = smoothStep(-5.2, -3.8, rim + 1.6 * (grain - 0.4)) * 0.95;
    const painted = mix(scaled(stripColour, 0.66 + 0.62 * middle), BORDER, border);
    const worn = 1 - 0.45 * smoothStep(-2.2, -0.2, rim);
    const strip = {
      rgb: scaled(painted, lightAt(index) * (0.86 + 0.3 * grain) * worn),
      alpha: smoothStep(0.5, -0.5, rim),
    };
    const shadow = shadowAt(index);
    const shadowReach = smoothStep(30, 50, y) * smoothStep(75, 64, y);
    return over(strip, { ...shadow, alpha: shadow.alpha * shadowReach });
  });
};
