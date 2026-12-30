import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { openPainter } from "../open_painter.mjs";
import { finishWall } from "./wall/finish_wall.mjs";
import { WALL_SIZE } from "./WALL_SIZE.mjs";
import { WALLS } from "./WALLS.mjs";

const PICTURE_WIDTH = 2560;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: "string" }, quality: { type: "string", default: "55" } },
});
const [scene] = positionals;
const wall = WALLS[scene];
if (wall === undefined) {
  throw new Error(`no such wall; the walls are ${Object.keys(WALLS).join(", ")}`);
}

const browser = await chromium.launch();
const page = await openPainter(browser, new URL("../", import.meta.url));
const drawn = await page.evaluate(async (wanted) => {
  const { paintLayers } = await import("/cave-wall/paint_layers.mjs");
  return paintLayers(wanted);
}, scene);
await browser.close();

const layers = Object.fromEntries(
  await Promise.all(
    drawn.map(async ([name, url]) => {
      const picture = sharp(Buffer.from(url.split(",")[1], "base64"));
      return [name, await picture.greyscale().raw().toBuffer()];
    }),
  ),
);
const file = values.out ?? wall.file;
const bytes = await sharp(finishWall(layers, wall.tone), { raw: { ...WALL_SIZE, channels: 3 } })
  .resize({ width: PICTURE_WIDTH })
  .webp({ quality: Number(values.quality), effort: 6 })
  .toBuffer();
writeFileSync(file, bytes);
const { dominant, channels } = await sharp(bytes).stats();
console.log(`${file}: ${bytes.length} bytes`);
console.log(`middle colour: ${channels.map(({ mean }) => Math.round(mean)).join(", ")}`, dominant);
