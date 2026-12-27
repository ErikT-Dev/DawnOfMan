import { techFileName } from "../../src/shared/techFileName.ts";
import type { DiscoveryCard } from "./DiscoveryCard.ts";
import type { Hex } from "./Hex.ts";
import { renderInline } from "./renderInline.ts";

const NO_LINKS: ReadonlySet<string> = new Set();

function hexForPage(hex: Hex): Readonly<Record<string, string>> {
  return {
    land: hex.land,
    work: hex.work,
    effect: renderInline(hex.effect, NO_LINKS),
    extra: hex.extra,
  };
}

function cardForPage(card: DiscoveryCard): Readonly<Record<string, unknown>> {
  const searchText = [
    ...card.techs.flatMap((tech) => [tech.name, tech.effect]),
    ...card.related,
  ].join(" ");
  return {
    no: card.card,
    age: card.age,
    rel: card.related,
    techs: card.techs.map((tech) => ({
      n: tech.name,
      e: renderInline(tech.effect, NO_LINKS),
      p: techFileName(tech.name),
    })),
    unlocks: card.unlocks,
    text: searchText.toLowerCase(),
  };
}

export function gameDataScript(
  hexes: ReadonlyArray<Hex>,
  cards: ReadonlyArray<DiscoveryCard>,
  cardsScript: string,
): string {
  return [
    "<script>",
    "{",
    `const TILES = ${JSON.stringify(hexes.map(hexForPage))};`,
    `const TECH = ${JSON.stringify(cards.map(cardForPage))};`,
    cardsScript,
    "}",
    "</script>",
  ].join("\n");
}
