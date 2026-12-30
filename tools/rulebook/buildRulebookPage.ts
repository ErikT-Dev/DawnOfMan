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
      "A generated island of all 84 hexes in open sea, with three tribes, their units and settlements",
      "How the map looks: an island made of hexes, with land types in pockets, a mountain range inland, bays on the coast and open sea around it. This island uses all 84 hexes, as every match does.",
    ),
    "S2.4": startFigure(),
    "M1.3": designFigure(
      "terrains.jpg",
      "One tile of each land type: Forest, Jungle, Meadows, Shrublands, Wetlands, Highlands, Taiga, Tundra, Mountain Belt and Sea",
      "How each land type looks. The board on a hex shows its food or extra type and forage type in its upper half, and what foraging gives in its bottom half.",
    ),
    "U1.3": designFigure(
      "units.jpg",
      "A Human in red with a spear, a Warrior in blue as a pair with stone clubs, and a Leader in purple with two companions, each standing and tapped",
      "How the units look: a Human carries a spear, a Warrior is a pair in wolf skins with stone clubs, a Leader with a feathered headdress stands in front of two companions. Each tribe has its own colour. A tapped unit sits on the ground, and its badge is dark with a dashed ring.",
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
