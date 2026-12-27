import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { collectDefinedRules } from "../../kit/tools/harness-check/collectDefinedRules.ts";
import { buildRulebookPage } from "./buildRulebookPage.ts";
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

  it("draws the icons and text with the game's own icons and font, loading nothing from elsewhere", () => {
    expect(page).toContain('@font-face{font-family:"Alegreya SC";src:url(data:font/woff2;base64,');
    expect(page).toMatch(
      /\.ic-food\{-webkit-mask-image:url\(data:image\/svg\+xml;base64,[^)]+\);mask-image:/,
    );
    expect(page).not.toMatch(/https:\/\/fonts\.|\.png/);
  });

  it("builds the same page every time", () => {
    expect(buildRulebookPage()).toBe(page);
  });
});
