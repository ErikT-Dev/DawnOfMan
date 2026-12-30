import sharp from "sharp";
import { GROUP_FRAME, TILE_FRAME } from "../map/paint/frames.mjs";
import { TRIBES } from "../map/pieces/TRIBES.mjs";
import { WINNER_SCENES } from "./WINNER_SCENES.mjs";
import { wornRim, wornShape } from "./worn_edge.mjs";

const PIXELS_PER_UNIT = 512 / TILE_FRAME.width;
const QUALITY = 75;
const DARK_GROUND = "#17120c";
const [folder = "public/map"] = process.argv.slice(2);

const pixels = (units) => Math.round(units * PIXELS_PER_UNIT);

const inFrame = async ({ name, x, y, size = 1, isOfTribe = false }, frame, colourName) => {
  const from = name === "city" || !isOfTribe ? TILE_FRAME : GROUP_FRAME;
  const left = pixels(x - from.centreX * size - frame.left);
  const top = pixels(y - from.centreY * size - frame.top);
  const width = pixels(from.width * size);
  const height = pixels(from.height * size);
  const cut = {
    left: Math.max(0, -left),
    top: Math.max(0, -top),
    right: Math.min(width, pixels(frame.width) - left),
    bottom: Math.min(height, pixels(frame.height) - top),
  };
  if (cut.right <= cut.left || cut.bottom <= cut.top) {
    return [];
  }
  const input = await sharp(`public/map/${isOfTribe ? `${name}-${colourName}` : name}.webp`)
    .resize(width, height, { fit: "fill" })
    .extract({
      left: cut.left,
      top: cut.top,
      width: cut.right - cut.left,
      height: cut.bottom - cut.top,
    })
    .png()
    .toBuffer();
  return [{ input, left: left + cut.left, top: top + cut.top }];
};

const paint = async (sceneName, { frame, pixelWidth, parts }, colourName) => {
  const pixelHeight = Math.round((pixelWidth * frame.height) / frame.width);
  const layers = await Promise.all(parts.map((part) => inFrame(part, frame, colourName)));
  const whole = await sharp({
    create: {
      width: pixels(frame.width),
      height: pixels(frame.height),
      channels: 4,
      background: DARK_GROUND,
    },
  })
    .composite(layers.flat())
    .png()
    .toBuffer();
  const { size } = await sharp(whole)
    .resize(pixelWidth, pixelHeight, { fit: "fill" })
    .composite([
      { input: wornRim(pixelWidth, pixelHeight) },
      { input: wornShape(pixelWidth, pixelHeight), blend: "dest-in" },
    ])
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(`${folder}/${sceneName}-${colourName}.webp`);
  console.log(`${sceneName}-${colourName}: ${size} bytes`);
};

for (const [sceneName, scene] of Object.entries(WINNER_SCENES)) {
  for (const colourName of Object.keys(TRIBES)) {
    await paint(sceneName, scene, colourName);
  }
}
