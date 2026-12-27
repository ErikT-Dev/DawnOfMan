import { existsSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { escapeHtml } from "../../kit/tools/harness-runner/escapeHtml.ts";
import type { ReportSection } from "../../kit/tools/harness-runner/ReportSection.ts";

const MODELS = "models";
const ISLAND = "island.spec.ts";
const PICTURE_ENDING = /\.(?:png|webp)$/u;
const PICTURE_WIDTH = 240;
const SCREENSHOT_WIDTH = 480;

function picturesIn(folder: string): ReadonlyArray<string> {
  return existsSync(folder)
    ? readdirSync(folder)
        .filter((file) => PICTURE_ENDING.test(file))
        .sort()
    : [];
}

function figureOf(link: string, caption: string, width: number): string {
  return `<figure style="display:inline-block;margin:0 1em 1em 0"><a href="${escapeHtml(link)}"><img src="${escapeHtml(link)}" alt="${escapeHtml(caption)}" width="${String(width)}" loading="lazy"></a><figcaption>${escapeHtml(caption)}</figcaption></figure>`;
}

function galleryOf(folder: string, reportFolder: string, width: number): string {
  const pictures = picturesIn(folder);
  if (pictures.length === 0) {
    return "<p>None yet.</p>";
  }
  const link = relative(reportFolder, folder).replaceAll("\\", "/");
  return `<div>${pictures.map((file) => figureOf(`${link}/${file}`, file.replace(PICTURE_ENDING, ""), width)).join("")}</div>`;
}

export function picturesSection(screensFolder: string, reportFolder: string): ReportSection {
  return {
    title: "Models and the island",
    html: [
      "<p>Each model's preview, rendered by the Blender scripts (<code>art/blender/build.py</code>) when they build it.</p>",
      galleryOf(join(screensFolder, MODELS), reportFolder, PICTURE_WIDTH),
      "<p>The island at whole-map and close zoom at each screen size, from the browser test <code>e2e/island.spec.ts</code> (every hex face up, with settlements, domestications and units of both tribes).</p>",
      galleryOf(join(screensFolder, ISLAND), reportFolder, SCREENSHOT_WIDTH),
    ].join(""),
  };
}
