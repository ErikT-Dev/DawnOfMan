import { readFileSync } from "node:fs";
import type { PageAssets } from "./PageAssets.ts";
import { RESOURCE_NAMES } from "./RESOURCE_NAMES.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { UNIT_NAMES } from "./UNIT_NAMES.ts";
import { readDesignTokens } from "./readDesignTokens.ts";
import { readText } from "./readText.ts";

const FONT_FACES = [
  ["Alegreya SC", 500, "normal"],
  ["Alegreya Sans", 400, "normal"],
  ["Alegreya Sans", 400, "italic"],
  ["Alegreya Sans", 500, "normal"],
  ["Alegreya Sans", 700, "normal"],
] as const;
const PAGE_TOKENS = [
  "--font-heading",
  "--font-painted",
  "--font-body",
  "--colour-icon-edge",
  "--rough-picture",
  "--shadow-around-picture",
  "--colour-title-edge",
  "--shadow-around-title",
] as const;
const PAINTED_FONT_FILE = 'url("/fonts/painted-hand.woff2")';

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

function paintedFontRule(): string {
  const rule = readText(RULEBOOK_PATHS.paintedFontStyle).trimEnd();
  if (!rule.includes(PAINTED_FONT_FILE)) {
    throw new Error(`${RULEBOOK_PATHS.paintedFontStyle} does not load ${PAINTED_FONT_FILE}.`);
  }
  return rule.replace(
    PAINTED_FONT_FILE,
    `url(data:font/woff2;base64,${base64Of(RULEBOOK_PATHS.paintedFont)})`,
  );
}

function fontRules(): string {
  const faces = FONT_FACES.map(([family, weight, style]) => {
    const fontPackage = family.toLowerCase().replace(" ", "-");
    const file = `${RULEBOOK_PATHS.fontFolder}/${fontPackage}/files/${fontPackage}-latin-${String(weight)}-${style}.woff2`;
    return `@font-face{font-family:"${family}";src:url(data:font/woff2;base64,${base64Of(file)}) format("woff2");font-weight:${String(weight)};font-style:${style};font-display:swap}`;
  });
  return [...faces, paintedFontRule()].join("\n");
}

function tokenRules(tokens: Readonly<Record<string, string>>): string {
  const values = PAGE_TOKENS.map((name) => `${name}:${requiredToken(tokens, name)}`);
  return `:root{${values.join(";")}}`;
}

function iconColour(name: string, tokens: Readonly<Record<string, string>>): string {
  return tokens[`--colour-resource-${name}-dark`] ?? "currentColor";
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
    style: [
      fontRules(),
      tokenRules(tokens),
      readText(`${folder}/style.css`).trimEnd(),
      iconRules(tokens),
    ].join("\n"),
    headScript: readText(`${folder}/head.js`).trimEnd(),
    cardsScript: readText(`${folder}/cards.js`).trimEnd(),
  };
}
