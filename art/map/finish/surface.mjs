import { layeredNoise } from "../paint/noise.mjs";

export const pixelsOf = (context) => {
  const { width, height } = context.canvas;
  return context.getImageData(0, 0, width, height).data;
};

export const grainAt = (x, y) => layeredNoise(x / 7, y / 6, 4);

export const middleAt = (x, y) => layeredNoise(x / 40 + 3, y / 32 + 9, 5);

const heightAt = (x, y) =>
  60 * layeredNoise(x / 120, y / 100, 4) +
  19 * layeredNoise(x / 30 + 7, y / 24, 5) +
  3 * layeredNoise(x / 6, y / 5 + 40, 2);

export const createLight = ({ width, height, scale }, offset) => {
  const columns = width * scale;
  const rows = height * scale;
  const heights = new Float32Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      heights[row * columns + column] = heightAt(column / scale + offset.x, row / scale + offset.y);
    }
  }
  return (column, row) => {
    const left = heights[row * columns + Math.max(0, column - scale)];
    const right = heights[row * columns + Math.min(columns - 1, column + scale)];
    const above = heights[Math.max(0, row - scale) * columns + column];
    const below = heights[Math.min(rows - 1, row + scale) * columns + column];
    const slope = right - left + (below - above) * 1.1;
    return Math.max(0.3, Math.min(1.6, 1 + slope * 0.13));
  };
};

export const createWornPicker = (pixels, { width, height, scale }, offset) => {
  const columns = width * scale;
  const rows = height * scale;
  const limited = (value, most) => Math.max(0, Math.min(most - 1, Math.floor(value)));
  return (column, row) => {
    const x = column / scale + offset.x;
    const y = row / scale + offset.y;
    const aside = (layeredNoise(x / 9, y / 9, 4) - 0.48) * 5 * scale;
    const down = (layeredNoise(x / 9 + 40, y / 9 + 7, 4) - 0.48) * 5 * scale;
    const index = (limited(row + down, rows) * columns + limited(column + aside, columns)) * 4;
    return {
      rgb: [pixels[index], pixels[index + 1], pixels[index + 2]],
      alpha: pixels[index + 3] / 255,
    };
  };
};

export const over = (above, below) => {
  const alpha = above.alpha + below.alpha * (1 - above.alpha);
  if (alpha === 0) {
    return { rgb: [0, 0, 0], alpha: 0 };
  }
  const share = above.alpha / alpha;
  return {
    rgb: above.rgb.map((value, index) => value * share + below.rgb[index] * (1 - share)),
    alpha,
  };
};

export const blurred = (context, radius) => {
  const canvas = document.createElement("canvas");
  canvas.width = context.canvas.width;
  canvas.height = context.canvas.height;
  const soft = canvas.getContext("2d", { willReadFrequently: true });
  soft.filter = `blur(${radius}px)`;
  soft.drawImage(context.canvas, 0, 0);
  return soft;
};

export const pictureOf = ({ width, height, scale }, colourAt) => {
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const context = canvas.getContext("2d");
  const image = context.createImageData(canvas.width, canvas.height);
  for (let row = 0; row < canvas.height; row++) {
    for (let column = 0; column < canvas.width; column++) {
      const { rgb, alpha } = colourAt(column, row);
      image.data.set([...rgb, alpha * 255], (row * canvas.width + column) * 4);
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL("image/png");
};
