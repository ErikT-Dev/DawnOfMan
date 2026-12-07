import { collectKnownIds } from "./collectKnownIds.ts";
import { escapeFigure } from "./escapeFigure.ts";
import { escapeHtml } from "./escapeHtml.ts";
import { gameDataScript } from "./gameDataScript.ts";
import { mapFigure } from "./mapFigure.ts";
import { rangeFigure } from "./rangeFigure.ts";
import { readCards } from "./readCards.ts";
import { readHexes } from "./readHexes.ts";
import { readLede } from "./readLede.ts";
import { readPageAssets } from "./readPageAssets.ts";
import { readSpecSections } from "./readSpecSections.ts";
import { readStartLayouts } from "./readStartLayouts.ts";
import { renderGameDataSections } from "./renderGameDataSections.ts";
import { renderPageHead } from "./renderPageHead.ts";
import { renderPageHeader } from "./renderPageHeader.ts";
import { renderSpecSection } from "./renderSpecSection.ts";

const TITLE = /^# (.*)$/m;

export function buildRulebookPage(): string {
  const sections = readSpecSections();
  const hexes = readHexes();
  const cards = readCards();
  const assets = readPageAssets();
  const knownIds = collectKnownIds(sections);
  const setupText = sections.find((section) => section.name === "setup")?.text ?? "";
  const figures = {
    "S2.2": mapFigure(readStartLayouts(setupText)),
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
