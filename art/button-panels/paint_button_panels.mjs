import { mkdirSync } from "node:fs";
import sharp from "sharp";
import { EDGE, EDGES, edgeColourAt } from "./edge.mjs";
import { FACE, FACES, faceColourAt } from "./face.mjs";

const [folder = "public/button-panels"] = process.argv.slice(2);

const FACE_WIDTH = 360;
const EDGE_WIDTH = 168;

const save = async (name, { width, height }, savedWidth, colourAt) => {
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
    .toFile(`${folder}/${name}.webp`);
  console.log(`${name}: ${size} bytes`);
};

mkdirSync(folder, { recursive: true });
for (const [name, look] of Object.entries(FACES)) {
  await save(name, FACE, FACE_WIDTH, faceColourAt(look));
}
for (const [name, look] of Object.entries(EDGES)) {
  await save(`${name}-edge`, EDGE, EDGE_WIDTH, edgeColourAt(look));
}
