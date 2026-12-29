import { over, pictureOf } from "../finish/surface.mjs";
import { layeredNoise, scaled, smoothStep } from "../paint/noise.mjs";
import { boardOffsetOf, boardShapeOf } from "./board_shape.mjs";

const PALE = [255, 240, 190];
const GREEN = [104, 196, 62];

export const BOARD_EDGES = {
  selected: [{ colour: PALE, from: 11, to: 4.5 }],
  tech: [{ colour: GREEN, from: 11, to: 4.5 }],
  "selected-tech": [
    { colour: PALE, from: 10, to: 4.5 },
    { colour: GREEN, from: 16.5, to: 10 },
  ],
};

export const paintBoardEdge = (frame, random, bands) => {
  const { width, centreX, centreY, scale } = frame;
  const columns = width * scale;
  const offset = boardOffsetOf(random);
  const { outside, lightAt } = boardShapeOf(frame, offset);
  return pictureOf(frame, (column, row) => {
    const index = row * columns + column;
    const x = column / scale - centreX;
    const y = row / scale - centreY;
    const grain = layeredNoise(x / 2.3 + offset, y / 2 + 50, 3);
    const depth = -outside[index] - 1.6 * (grain - 0.4);
    const painted = bands.map(({ colour, from, to }) => ({
      rgb: scaled(colour, lightAt(index) * (0.86 + 0.3 * grain)),
      alpha:
        0.95 * smoothStep(from + 0.8, from - 0.8, depth) * smoothStep(to - 0.7, to + 0.7, depth),
    }));
    return painted.reduce((below, band) => over(band, below));
  });
};
