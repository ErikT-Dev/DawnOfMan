import { iconTag } from "./iconTag.ts";
import type { PageSummary } from "./PageSummary.ts";
import { RESOURCE_NAMES } from "./RESOURCE_NAMES.ts";
import { UNIT_NAMES } from "./UNIT_NAMES.ts";

function figure(value: string, label: string): string {
  return `<li><b>${value}</b><span>${label}</span></li>`;
}

export function renderPageHeader(summary: PageSummary): string {
  const legend = [...UNIT_NAMES, ...RESOURCE_NAMES]
    .map((name) => `<li>${iconTag(name)}<span>${name}</span></li>`)
    .join("");
  const links = summary.navigation.map(([id, title]) => `<a href="#${id}">${title}</a>`).join("");
  return [
    '<body>\n<header class="band head">\n<div class="wrap">',
    '<h1><img class="tent" src="painted-tent.svg" alt=""><span class="name">Dawn of Man</span></h1>',
    `<p class="lede">${summary.lede}</p>`,
    '<p class="note">Every rule has a number, such as <a href="#T5.8">T5.8</a>. To suggest a change, comment on the rule and name its number.</p>',
    '<ul class="figs">',
    figure("2–4", "players"),
    figure(String(summary.hexCount), "map hexes"),
    figure(String(summary.cardCount), "discovery cards"),
    figure(String(summary.ageCount), `ages, 0 to ${summary.ageCount - 1}`),
    figure("6", "units per tribe at most"),
    "</ul>",
    `<ul class="legend">${legend}</ul>`,
    "</div>\n</header>",
    `<nav aria-label="Sections"><div class="scroll">${links}</div></nav>`,
  ].join("\n");
}
