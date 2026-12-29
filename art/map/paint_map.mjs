import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { BOARD_FRAME, HUMAN_FRAME, TILE_FRAME } from "./paint/frames.mjs";

const PAINTERS = 3;
const QUALITY = 75;
const QUALITY_OF_FRONTS = 60;
const ORIGIN = "http://paint.localhost";
const FOLDER = fileURLToPath(new URL(".", import.meta.url));

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: "string", default: "public/map" },
    size: { type: "string", default: "512" },
    quality: { type: "string" },
  },
});
const pixelsPerUnit = Number(values.size) / TILE_FRAME.width;

const qualityOf = (name) => {
  const usual = name.endsWith("-front") ? QUALITY_OF_FRONTS : QUALITY;
  return Number(values.quality ?? usual);
};

const frameOf = (name) => {
  if (name.startsWith("board")) {
    return BOARD_FRAME;
  }
  return name.startsWith("human") ? HUMAN_FRAME : TILE_FRAME;
};

const browser = await chromium.launch();

const openPainter = async () => {
  const page = await browser.newPage();
  page.on("pageerror", (error) => console.error(error.message));
  await page.route(`${ORIGIN}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    return pathname === "/"
      ? route.fulfill({ contentType: "text/html", body: "<!doctype html>" })
      : route.fulfill({ path: `${FOLDER}${pathname.slice(1)}`, contentType: "text/javascript" });
  });
  await page.goto(ORIGIN);
  return page;
};

const paint = async (page, name) => {
  const url = await page.evaluate(async (wanted) => {
    const { PAINTINGS } = await import("/PAINTINGS.mjs");
    return PAINTINGS[wanted]();
  }, name);
  const bytes = await sharp(Buffer.from(url.split(",")[1], "base64"))
    .resize({ width: Math.round(frameOf(name).width * pixelsPerUnit) })
    .webp({ quality: qualityOf(name), alphaQuality: 50, effort: 6 })
    .toBuffer();
  writeFileSync(`${values.out}/${name}.webp`, bytes);
  console.log(`${name}: ${bytes.length} bytes`);
};

const painters = await Promise.all(Array.from({ length: PAINTERS }, openPainter));
const allNames = await painters[0].evaluate(async () => {
  const { PAINTINGS } = await import("/PAINTINGS.mjs");
  return Object.keys(PAINTINGS);
});
const names =
  positionals.length === 0
    ? allNames
    : allNames.filter((name) => positionals.some((start) => name.startsWith(start)));
if (names.length === 0) {
  throw new Error(`no painting has such a name; the names are ${allNames.join(", ")}`);
}
mkdirSync(values.out, { recursive: true });
const waiting = [...names];
await Promise.all(
  painters.map(async (page) => {
    while (waiting.length > 0) {
      await paint(page, waiting.shift());
    }
  }),
);
await browser.close();
