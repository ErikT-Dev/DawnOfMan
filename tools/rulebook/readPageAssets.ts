import { readFileSync } from "node:fs";
import type { PageAssets } from "./PageAssets.ts";
import { RESOURCE_NAMES } from "./RESOURCE_NAMES.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { UNIT_NAMES } from "./UNIT_NAMES.ts";
import { readDesignTokens } from "./readDesignTokens.ts";
import { readText } from "./readText.ts";

const FONT_FACES = [
  ["Alegreya SC", 500, "normal"],
  ["Alegreya SC", 700, "normal"],
  ["Alegreya Sans", 400, "normal"],
  ["Alegreya Sans", 400, "italic"],
  ["Alegreya Sans", 500, "normal"],
  ["Alegreya Sans", 700, "normal"],
] as const;

function base64Of(path: string): string {
  return readFileSync(path).toString("base64");
}

function requiredToken(tokens: Readonly<Record<string, string>>, name: string): string {
  const value = tokens[name];
  if (value === undefined) {
    throw new Error(`The design tokens have no ${name}.`);
  }
  return value;
}

function fontRules(tokens: Readonly<Record<string, string>>): string {
  const faces = FONT_FACES.map(([family, weight, style]) => {
    const fontPackage = family.toLowerCase().replace(" ", "-");
    const file = `${RULEBOOK_PATHS.fontFolder}/${fontPackage}/files/${fontPackage}-latin-${String(weight)}-${style}.woff2`;
    return `@font-face{font-family:"${family}";src:url(data:font/woff2;base64,${base64Of(file)}) format("woff2");font-weight:${String(weight)};font-style:${style};font-display:swap}`;
  });
  const stacks = `:root{--font-heading:${requiredToken(tokens, "--font-heading")};--font-body:${requiredToken(tokens, "--font-body")}}`;
  return [...faces, stacks].join("\n");
}

function iconColour(name: string, tokens: Readonly<Record<string, string>>): string {
  const light = tokens[`--colour-resource-${name}`];
  const dark = tokens[`--colour-resource-${name}-dark`];
  return light === undefined || dark === undefined
    ? "currentColor"
    : `light-dark(${dark},${light})`;
}

function iconRules(tokens: Readonly<Record<string, string>>): string {
  return [...UNIT_NAMES, ...RESOURCE_NAMES]
    .map((label) => label.toLowerCase())
    .sort()
    .map((name) => {
      const drawing = base64Of(`${RULEBOOK_PATHS.iconFolder}/${name}.svg`);
      const mask = `url(data:image/svg+xml;base64,${drawing})`;
      return `.ic-${name}{-webkit-mask-image:${mask};mask-image:${mask};background-color:${iconColour(name, tokens)}}`;
    })
    .join("\n");
}

export function readPageAssets(): PageAssets {
  const folder = RULEBOOK_PATHS.pageFolder;
  const tokens = readDesignTokens();
  return {
    style: [fontRules(tokens), readText(`${folder}/style.css`).trimEnd(), iconRules(tokens)].join(
      "\n",
    ),
    headScript: readText(`${folder}/head.js`).trimEnd(),
    cardsScript: readText(`${folder}/cards.js`).trimEnd(),
  };
}
