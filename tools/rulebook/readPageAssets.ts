import { readdirSync, readFileSync } from "node:fs";
import type { PageAssets } from "./PageAssets.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { readText } from "./readText.ts";

function base64Of(path: string): string {
  return readFileSync(path).toString("base64");
}

function iconRules(): string {
  const folder = `${RULEBOOK_PATHS.pageFolder}/icons`;
  return readdirSync(folder)
    .filter((file) => file.endsWith(".png"))
    .sort()
    .map(
      (file) =>
        `.ic-${file.replace(".png", "")}{background-image:url(data:image/png;base64,${base64Of(`${folder}/${file}`)})}`,
    )
    .join("\n");
}

export function readPageAssets(): PageAssets {
  const folder = RULEBOOK_PATHS.pageFolder;
  const font = `@font-face{font-family:"Aprehistory";src:url(data:font/ttf;base64,${base64Of(`${folder}/font.ttf`)}) format("truetype");font-display:swap}`;
  return {
    style: [font, readText(`${folder}/style.css`).trimEnd(), iconRules()].join("\n"),
    headScript: readText(`${folder}/head.js`).trimEnd(),
    cardsScript: readText(`${folder}/cards.js`).trimEnd(),
  };
}
