import { mkdirSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { openPainter } from "../open_painter.mjs";
import {
  BADGE_FRAME,
  BOARD_FRAME,
  EVENT_FRAME,
  FLAG_FRAME,
  GROUP_FRAME,
  HUMAN_FRAME,
  LABEL_FRAME,
  TILE_FRAME,
} from "./paint/frames.mjs";

const PAINTERS = 3;
const QUALITY = 75;
const QUALITY_OF_SMALL_PARTS = 60;
const QUALITY_OF_ALPHA = 50;
const QUALITY_OF_SOFT_ALPHA = 90;
const FOLDER = new URL(".", import.meta.url);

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
  const usual = /-(?:front|sky)$/u.test(name) ? QUALITY_OF_SMALL_PARTS : QUALITY;
  return Number(values.quality ?? usual);
};

const FRAMES_OF_PIECES = {
  badge: BADGE_FRAME,
  board: BOARD_FRAME,
  flag: FLAG_FRAME,
  human: HUMAN_FRAME,
  label: LABEL_FRAME,
  mark: BADGE_FRAME,
  warrior: GROUP_FRAME,
  leader: GROUP_FRAME,
  deer: EVENT_FRAME,
  fox: EVENT_FRAME,
  rabbit: EVENT_FRAME,
  badger: EVENT_FRAME,
  bird: EVENT_FRAME,
  basket: EVENT_FRAME,
};

const frameOf = (name) => FRAMES_OF_PIECES[name.split("-")[0]] ?? TILE_FRAME;

const qualityOfAlpha = (name) =>
  /^(?:event-edge|label)/u.test(name) || frameOf(name) === EVENT_FRAME
    ? QUALITY_OF_SOFT_ALPHA
    : QUALITY_OF_ALPHA;

const browser = await chromium.launch();

const paint = async (page, name) => {
  const url = await page.evaluate(async (wanted) => {
    const { PAINTINGS } = await import("/PAINTINGS.mjs");
    return PAINTINGS[wanted]();
  }, name);
  const bytes = await sharp(Buffer.from(url.split(",")[1], "base64"))
    .resize({ width: Math.round(frameOf(name).width * pixelsPerUnit) })
    .webp({ quality: qualityOf(name), alphaQuality: qualityOfAlpha(name), effort: 6 })
    .toBuffer();
  writeFileSync(`${values.out}/${name}.webp`, bytes);
  console.log(`${name}: ${bytes.length} bytes`);
};

const painters = await Promise.all(
  Array.from({ length: PAINTERS }, () => openPainter(browser, FOLDER)),
);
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
