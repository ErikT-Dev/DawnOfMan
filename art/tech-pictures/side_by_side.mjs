import { chromium } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";
import { techFileName } from "../../src/shared/techFileName.ts";
import { readTechScenes } from "../../tools/tech-pictures/readTechScenes.ts";
import { TECH_PICTURES_FOLDER } from "../../tools/tech-pictures/TECH_PICTURES_FOLDER.ts";

const [output] = process.argv.slice(2);
if (output === undefined) {
  throw new Error("name the picture to write: node art/tech-pictures/side_by_side.mjs all.png");
}
const MOST_ALIKE = 24;

const painted = readTechScenes()
  .map((scene) => ({
    ...scene,
    file: `${TECH_PICTURES_FOLDER}/small/${techFileName(scene.tech)}.webp`,
  }))
  .filter(({ file }) => existsSync(file))
  .map(({ card, tech, file }) => ({
    name: `${card} ${tech}`,
    url: `data:image/webp;base64,${readFileSync(file).toString("base64")}`,
  }));
const figure = ({ name, url }) =>
  `<figure><img src="${url}"><figcaption>${name}</figcaption></figure>`;

const pairsByLikeness = (most) => {
  const width = 20;
  const height = 14;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.imageSmoothingQuality = "high";
  const shapes = [...document.querySelectorAll("#all img")].map((picture) => {
    context.drawImage(picture, 0, 0, width, height);
    const { data } = context.getImageData(0, 0, width, height);
    const light = Array.from(
      { length: width * height },
      (unused, k) => data[k * 4] * 0.3 + data[k * 4 + 1] * 0.59 + data[k * 4 + 2] * 0.11,
    );
    const mean = light.reduce((sum, value) => sum + value, 0) / light.length;
    const length = Math.hypot(...light.map((value) => value - mean));
    return light.map((value) => (value - mean) / length);
  });
  return shapes
    .flatMap((shape, a) =>
      shapes.slice(a + 1).map((other, k) => ({
        a,
        b: a + 1 + k,
        likeness: shape.reduce((sum, value, at) => sum + value * other[at], 0),
      })),
    )
    .sort((one, two) => two.likeness - one.likeness)
    .slice(0, most);
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
await page.setContent(
  `<style>body{margin:8px;background:#2b2a29;color:#eee;font:9px sans-serif}div{display:flex;flex-wrap:wrap;gap:6px}figure{margin:0;width:60px}img{display:block;width:60px;height:41px;border-radius:4px}figcaption{height:22px;overflow:hidden}section{display:flex;gap:2px;margin-right:12px}</style><h2>All ${painted.length}</h2><div id="all">${painted.map(figure).join("")}</div><h2>The most alike</h2><div id="alike"></div>`,
);
await page.evaluate(() => Promise.all([...document.images].map((picture) => picture.decode())));
const alike = await page.evaluate(pairsByLikeness, MOST_ALIKE);
await page.evaluate(
  (html) => {
    document.querySelector("#alike").innerHTML = html;
  },
  alike.map(({ a, b }) => `<section>${figure(painted[a])}${figure(painted[b])}</section>`).join(""),
);
await page.screenshot({ path: output, fullPage: true });
await browser.close();
for (const { a, b, likeness } of alike) {
  console.log(`${likeness.toFixed(2)}  ${painted[a].name} / ${painted[b].name}`);
}
