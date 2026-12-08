import { collectKnownIds } from "./collectKnownIds.ts";
import { designFigure } from "./designFigure.ts";
import { escapeFigure } from "./escapeFigure.ts";
import { escapeHtml } from "./escapeHtml.ts";
import { gameDataScript } from "./gameDataScript.ts";
import { rangeFigure } from "./rangeFigure.ts";
import { readCards } from "./readCards.ts";
import { readHexes } from "./readHexes.ts";
import { readLede } from "./readLede.ts";
import { readPageAssets } from "./readPageAssets.ts";
import { readSpecSections } from "./readSpecSections.ts";
import { renderGameDataSections } from "./renderGameDataSections.ts";
import { renderPageHead } from "./renderPageHead.ts";
import { renderPageHeader } from "./renderPageHeader.ts";
import { renderSpecSection } from "./renderSpecSection.ts";
import { startFigure } from "./startFigure.ts";

const TITLE = /^# (.*)$/m;

export function buildRulebookPage(): string {
  const sections = readSpecSections();
  const hexes = readHexes();
  const cards = readCards();
  const assets = readPageAssets();
  const knownIds = collectKnownIds(sections);
  const figures = {
    "S2.1": designFigure(
      "island.jpg",
      "A generated island of 60 hexes in a ring of sea, with three tribes, their units and settlements",
      "How the map looks: an island made of hexes, with land types in pockets, a mountain range inland, bays on the coast and a ring of sea. This picture shows a smaller island of 60 hexes; a match uses all 84.",
    ),
    "S2.4": startFigure(),
    "M1.3": designFigure(
      "terrains.jpg",
      "One tile of each land type: Forest, Jungle, Meadows, Shrublands, Wetlands, Highlands, Taiga, Tundra, Mountain Belt and Sea",
      "How each land type looks. The board at the front of a hex shows its food or extra type and working type at the top, and what working it gives at the bottom.",
    ),
    "U1.3": designFigure(
      "units.jpg",
      "The units in the four tribe colours: a Human with a basket, a Warrior pair with club and axe, and a Leader with two companions, standing and tapped",
      "How the units look: a Human carries a basket, a Warrior is two men with a club and an axe, a Leader stands in front of two companions. A tapped unit sits on stones.",
    ),
    "ST2.1": designFigure(
      "settlements.jpg",
      "A settlement of tents, a village of huts behind a palisade, a city with a longhouse and stone wall, a pen of animals and a field of grain",
      "How settlements look: a settlement is a camp of tents, a village has huts and a palisade, a city has a longhouse and a stone wall. Domesticated animals and grains show as a pen and a field.",
    ),
    "M2.3": rangeFigure(),
    "C3.1": escapeFigure(),
  };
  const summary = {
    lede: escapeHtml(readLede()),
    hexCount: hexes.length,
    cardCount: cards.length,
    ageCount: new Set(cards.map((card) => card.age)).size,
    navigation: [
      ...sections.map(
        (section) => [section.name, TITLE.exec(section.text)?.[1] ?? section.name] as const,
      ),
      ["hexes", "All hexes"] as const,
      ["cards", "All discovery cards"] as const,
    ],
  };
  return [
    renderPageHead(assets),
    renderPageHeader(summary),
    "<main>",
    ...sections.map((section) => renderSpecSection(section, knownIds, figures)),
    renderGameDataSections(summary),
    "</main>",
    gameDataScript(hexes, cards, assets.cardsScript),
    "</body>",
    "</html>",
    "",
  ].join("\n");
}
