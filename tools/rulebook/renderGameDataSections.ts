import type { PageSummary } from "./PageSummary.ts";

export function renderGameDataSections(summary: PageSummary): string {
  return [
    '<section class="band" id="hexes"><div class="wrap">',
    "<h2>All hexes</h2>",
    `<p class="text">The ${summary.hexCount} hexes of the map (M1): land type, then the hex's board: food or extra type and forage type, and what foraging gives.</p>`,
    '<div class="tools" id="tileTools" role="group" aria-label="Filter hexes by forage type"></div>',
    '<p class="count" id="tileCount" aria-live="polite"></p>',
    '<div class="hexgrid" id="tileGrid"></div>',
    "</div></section>",
    "",
    '<section class="band" id="cards"><div class="wrap">',
    "<h2>All discovery cards</h2>",
    `<p class="text">The ${summary.cardCount} discovery cards (D1), with a picture for each discovery. Each shows its 3 discoveries from top to bottom, its age, the related discoveries at the bottom, and what it unlocks. Its discoveries may be learned in any order.</p>`,
    '<div class="tools">',
    '<input type="search" id="techSearch" placeholder="Search discoveries" aria-label="Search discovery names and effects">',
    "</div>",
    '<div class="tools" id="ageTools" role="group" aria-label="Filter by age"></div>',
    '<p class="count" id="techCount" aria-live="polite"></p>',
    '<div class="grid" id="techGrid"></div>',
    "</div></section>",
  ].join("\n");
}
