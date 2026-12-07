import type { PageSummary } from "./PageSummary.ts";

export function renderGameDataSections(summary: PageSummary): string {
  return [
    '<section class="band" id="hexes"><div class="wrap">',
    "<h2>All hexes</h2>",
    `<p class="text">The ${summary.hexCount} hexes of the map (M1): land type at the top, working type and effect in the box, food or extra type at the bottom.</p>`,
    '<div class="tools" id="tileTools" role="group" aria-label="Filter hexes by working type"></div>',
    '<p class="count" id="tileCount" aria-live="polite"></p>',
    '<div class="hexgrid" id="tileGrid"></div>',
    "</div></section>",
    "",
    '<section class="band" id="cards"><div class="wrap">',
    "<h2>All discovery cards</h2>",
    `<p class="text">The ${summary.cardCount} discovery cards (D1), with the pictures printed on them. Each shows its 3 techs from top to bottom, its age, the related techs at the bottom, and what it unlocks. In the ordered game mode a card's techs are discovered from the bottom up.</p>`,
    '<div class="tools">',
    '<input type="search" id="techSearch" placeholder="Search techs" aria-label="Search tech names and effects">',
    "</div>",
    '<div class="tools" id="ageTools" role="group" aria-label="Filter by age"></div>',
    '<p class="count" id="techCount" aria-live="polite"></p>',
    '<div class="grid" id="techGrid"></div>',
    "</div></section>",
  ].join("\n");
}
