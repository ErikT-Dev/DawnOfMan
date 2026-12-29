import { clamp, layeredNoise, mix } from "../../map/paint/noise.mjs";
import { PIGMENTS } from "../PIGMENTS.mjs";
import { WALL_SIZE } from "../WALL_SIZE.mjs";

const { width, height } = WALL_SIZE;
const FULL_COAL = 0.93;

const unevenPlaceOf = (x, y) => {
  const column = x + (layeredNoise(x / 15, y / 15, 2) - 0.37) * 11;
  const row = y + (layeredNoise(x / 15 + 40, y / 15 + 7, 2) - 0.37) * 11;
  const inside = (value, size) => Math.max(0, Math.min(size - 1, Math.trunc(value)));
  return inside(row, height) * width + inside(column, width);
};

const rubbedCoal = (amount, grain, mottle) =>
  clamp(amount * (1.55 - 0.95 * (1 - grain / 0.8)) - 0.12) * 0.86 * (0.7 + 0.3 * mottle);

const wornPaint = (amount, { cover, wear }, { grain, mottle, rubbedAway }) =>
  clamp((amount * 1.75 - wear * (1 - grain / 0.88) - rubbedAway) * 1.5) *
  cover *
  Math.min(1, amount * 1.6) *
  (0.62 + 0.38 * mottle);

export const paintedOver = (rock, { x, y, rockGrain }, layers, { pigments, paintStrength }) => {
  const place = unevenPlaceOf(x, y);
  const wall = {
    grain: 0.55 * rockGrain + 0.45 * layeredNoise(x / 19 + 3, y / 14 + 50, 4),
    mottle: clamp((layeredNoise(x / 34 + 70, y / 30 + 20, 5) - 0.3) * 3.2),
    rubbedAway: 2.6 * Math.max(0, 0.5 - layeredNoise(x / 60 + 8, y / 52 + 70, 4)),
  };
  return PIGMENTS.reduce((colour, pigment) => {
    const amount = layers[pigment.name][place] / 255;
    if (amount < 0.01) {
      return colour;
    }
    const isRubbed = pigment.name === "coal" && amount < FULL_COAL;
    const cover = isRubbed
      ? rubbedCoal(amount, wall.grain, wall.mottle)
      : wornPaint(amount, pigment, wall);
    return mix(colour, pigments[pigment.name], cover * paintStrength);
  }, rock);
};
