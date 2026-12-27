import { chromium } from "@playwright/test";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { format, resolveConfig } from "prettier";
import { techFileName } from "../../src/shared/techFileName.ts";
import { readTechScenes } from "../../tools/tech-pictures/readTechScenes.ts";
import { TECH_PICTURES_FOLDER } from "../../tools/tech-pictures/TECH_PICTURES_FOLDER.ts";
import { DEFS, H, W } from "./paint.mjs";
import { onRock, ROCKS } from "./rock.mjs";

const SIZES = [
  { size: "large", width: 1050, height: 714, mostBytes: 100_000 },
  { size: "small", width: 200, height: 136, mostBytes: 10_000 },
];
const PAINTED_TECHS_FILE = "src/client/paintedTechs.json";

const asWebp = async ({ png, width, height, mostBytes }) => {
  const picture = new Image();
  picture.src = `data:image/png;base64,${png}`;
  await picture.decode();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  context.imageSmoothingQuality = "high";
  context.drawImage(picture, 0, 0, width, height);
  for (let quality = 0.88; quality > 0.3; quality -= 0.03) {
    const webp = canvas.toDataURL("image/webp", quality).split(",")[1];
    if ((webp.length * 3) / 4 <= mostBytes) {
      return { webp, quality };
    }
  }
  throw new Error("the picture has too much fine detail for its size limit");
};

const drawTech = async (page, { tech, rock }, { seed, draw }) => {
  await page.setContent(
    `<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}${onRock(ROCKS[rock], seed, draw())}</svg></body>`,
  );
  const png = (await page.screenshot()).toString("base64");
  for (const { size, ...limits } of SIZES) {
    const { webp, quality } = await page.evaluate(asWebp, { png, ...limits });
    const bytes = Buffer.from(webp, "base64");
    writeFileSync(`${TECH_PICTURES_FOLDER}/${size}/${techFileName(tech)}.webp`, bytes);
    console.log(`${tech}, ${size}: ${bytes.length} bytes at quality ${quality.toFixed(2)}`);
  }
};

const cards = process.argv.slice(2).map(Number);
if (cards.length === 0) {
  throw new Error("name the cards to draw: node art/tech-pictures/draw.mjs 25 26");
}
for (const { size } of SIZES) {
  mkdirSync(`${TECH_PICTURES_FOLDER}/${size}`, { recursive: true });
}
const scenes = readTechScenes();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
for (const card of cards) {
  const { TECHS } = await import(`./cards/${card}.mjs`);
  for (const [tech, picture] of Object.entries(TECHS)) {
    const scene = scenes.find((candidate) => candidate.card === card && candidate.tech === tech);
    if (scene === undefined) {
      throw new Error(`card ${card} has no tech "${tech}" in scenes.txt`);
    }
    await drawTech(page, scene, picture);
  }
}
await browser.close();
const painted = readdirSync(`${TECH_PICTURES_FOLDER}/small`)
  .map((file) => file.replace(".webp", ""))
  .sort();
writeFileSync(
  PAINTED_TECHS_FILE,
  await format(JSON.stringify(painted), {
    ...(await resolveConfig(PAINTED_TECHS_FILE)),
    parser: "json",
  }),
);
