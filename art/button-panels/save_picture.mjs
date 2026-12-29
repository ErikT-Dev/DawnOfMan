import sharp from "sharp";

export const savePicture = async (file, { width, height }, savedWidth, colourAt) => {
  const pixels = Buffer.alloc(width * height * 4);
  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      const { rgb, alpha } = colourAt(column, row);
      const channels = [...rgb, alpha * 255].map((value) => Math.max(0, Math.min(255, value)));
      pixels.set(channels, (row * width + column) * 4);
    }
  }
  const { size } = await sharp(pixels, { raw: { width, height, channels: 4 } })
    .resize({ width: savedWidth })
    .webp({ quality: 55, alphaQuality: 70, effort: 6 })
    .toFile(file);
  console.log(`${file}: ${size} bytes`);
};
