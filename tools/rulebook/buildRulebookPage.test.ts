import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { collectDefinedRules } from "../../kit/tools/harness-check/collectDefinedRules.ts";
import { charactersOfFontFace } from "../check/charactersOfFontFace.ts";
import { buildRulebookPage } from "./buildRulebookPage.ts";
import { PAGE_PICTURES } from "./PAGE_PICTURES.ts";
import { readCards } from "./readCards.ts";
import { readHexes } from "./readHexes.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { readSpecSections } from "./readSpecSections.ts";

const page = buildRulebookPage();

function listLength(name: string): number {
  const json = new RegExp(`const ${name} = (.*);\n`).exec(page)?.[1] ?? "null";
  const list: unknown = JSON.parse(json);
  return Array.isArray(list) ? list.length : -1;
}

describe("the rulebook page", () => {
  it("gives every rule of the spec its own anchor", () => {
    const ruleIds = readSpecSections().flatMap((section) => collectDefinedRules(section.text));
    expect(ruleIds.length).toBeGreaterThan(200);
    const missing = ruleIds.filter((id) => !page.includes(`<li id="${id}" class="rule">`));
    expect(missing).toEqual([]);
  });

  it("links a rule reference to the rule it names", () => {
    expect(page).toContain('<a href="#T5.8">T5.8</a>');
  });

  it("lists every hex and every discovery card", () => {
    expect(listLength("TILES")).toBe(84);
    expect(listLength("TECH")).toBe(152);
  });

  it("shows amounts and units with their icons", () => {
    expect(page).not.toContain("[Human]");
    expect(page).toContain(
      '<span class="amt">-1&nbsp;<i class="ic ic-action" aria-hidden="true"></i>',
    );
  });

  it("shows the pictures of the approved map design", () => {
    for (const file of ["island.jpg", "terrains.jpg", "units.jpg", "settlements.jpg"]) {
      expect(page).toContain(`<img src="design/${file}"`);
    }
  });

  it("shows a picture of its own for every tech", () => {
    const pictures = [...page.matchAll(/"p":"([a-z-]+)"/gu)].map(([, picture]) => picture ?? "");
    expect(new Set(pictures).size).toBe(456);
    const missing = pictures.filter(
      (picture) => !existsSync(`${RULEBOOK_PATHS.techPictureFolder}/${picture}.webp`),
    );
    expect(missing).toEqual([]);
  });

  it("shows the cave wall, the hide and the stone from the pictures published beside it", () => {
    const pictures = [...page.matchAll(/url\("([^"]+)"\)|<img class="tent" src="([^"]+)"/gu)].map(
      ([, inStyle, inPage]) => inStyle ?? inPage ?? "",
    );
    expect([...new Set(pictures)].sort()).toEqual(PAGE_PICTURES);
  });

  it("has one look, also on a computer set to dark mode", () => {
    expect(page).toContain("color-scheme: light;");
    expect(page).not.toMatch(/light-dark\(|data-theme|prefers-color-scheme/u);
  });

  it("draws every painted text with characters of the painted font", () => {
    const fontFace = page.slice(page.indexOf("unicode-range:"));
    const headings = [...page.matchAll(/<h[123]>(.*?)<\/h[123]>/gu)].map(([, text]) => text ?? "");
    const techs = readCards().flatMap((card) => card.techs.map((tech) => tech.name));
    const figures = [...page.matchAll(/<li><b>(.*?)<\/b>/gu)].map(([, text]) => text ?? "");
    const texts = [...headings, ...figures, ...techs, ...readHexes().map((hex) => hex.land)];
    const drawn = charactersOfFontFace(fontFace);
    const missing = texts
      .map((text) => text.replaceAll(/<[^>]*>/gu, ""))
      .filter((text) => Array.from(text).some((character) => !drawn.includes(character)));
    expect(headings.length).toBeGreaterThan(20);
    expect(figures).toHaveLength(5);
    expect(missing).toEqual([]);
  });

  it("draws the icons and text with the game's own icons and font, loading nothing from elsewhere", () => {
    expect(page).toContain('@font-face{font-family:"Alegreya SC";src:url(data:font/woff2;base64,');
    expect(page).toContain('font-family: "Painted Hand"');
    expect(page).not.toContain("/fonts/painted-hand.woff2");
    expect(page).toMatch(
      /\.ic-food\{-webkit-mask-image:url\(data:image\/svg\+xml;base64,[^)]+\);mask-image:/,
    );
    expect(page).not.toMatch(/https:\/\/fonts\.|\.png/);
  });

  it("builds the same page every time", () => {
    expect(buildRulebookPage()).toBe(page);
  });
});
