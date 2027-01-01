import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { openPainter } from "../open_painter.mjs";
import { ringed } from "./worn_ring.mjs";

const [folder = "public/event-icons"] = process.argv.slice(2);
const PICTURES = [
  { folder, size: 264, scale: 3 },
  { folder: `${folder}/large`, size: 760, scale: 7 },
];
const QUALITY = 85;
const RINGS = {
  inhospitable: { ring: [142, 112, 196], offset: 9.1 },
  "easy-going": { ring: [212, 226, 236], offset: 18.2 },
  plenty: { ring: [128, 164, 66], offset: 27.3 },
};

const browser = await chromium.launch();
const page = await openPainter(browser, new URL("..", import.meta.url));
for (const { folder: target, size, scale } of PICTURES) {
  await mkdir(target, { recursive: true });
  for (const [name, ring] of Object.entries(RINGS)) {
    const url = await page.evaluate(
      async ([wanted, sharpness]) => {
        const { EVENT_SCENES } = await import("/event-icons/EVENT_SCENES.mjs");
        return EVENT_SCENES[wanted](sharpness);
      },
      [name, scale],
    );
    const scene = await sharp(Buffer.from(url.split(",")[1], "base64"))
      .resize(size, size, { kernel: "lanczos3" })
      .modulate({ brightness: 1.14, saturation: 1.1 })
      .sharpen()
      .flatten({ background: "#000" })
      .raw()
      .toBuffer();
    const written = await sharp(ringed(scene, size, ring), {
      raw: { width: size, height: size, channels: 4 },
    })
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(`${target}/${name}.webp`);
    console.log(`${target}/${name}: ${written.size} bytes`);
  }
}
await browser.close();
