import type { CardEffects } from "./CardEffects";
import { cardEffectsNaming } from "./cardEffectsNaming";
import type { CardReading } from "./CardReading";
import { cardReadingsOf } from "./cardReadingsOf";
import type { Tribe } from "./Tribe";

function isNamedOn(cards: ReadonlyArray<CardReading>, bracketText: string): boolean {
  return cards.some(({ bracketTexts }) => bracketTexts.includes(bracketText));
}

function effectsAfter(
  earlierCards: ReadonlyArray<CardReading>,
  { readings }: CardReading,
): CardEffects {
  return cardEffectsNaming(
    readings.flatMap(({ beforeBrackets, firstEffects, laterEffects }, index) => {
      const isSeen =
        beforeBrackets !== undefined &&
        (isNamedOn(earlierCards, beforeBrackets) ||
          readings.slice(0, index).some((earlier) => earlier.beforeBrackets === beforeBrackets));
      return isSeen ? laterEffects : firstEffects;
    }),
  );
}

export function cardEffectsOf(
  tribe: Pick<Tribe, "cards" | "complete">,
): ReadonlyArray<CardEffects> {
  const cards = cardReadingsOf(tribe);
  return cards.map((card, index) => {
    const [bracketText, secondBracketText] = card.bracketTexts;
    if (bracketText === undefined) {
      return card.firstEffects;
    }
    const earlierCards = cards.slice(0, index);
    if (secondBracketText !== undefined) {
      return effectsAfter(earlierCards, card);
    }
    return isNamedOn(earlierCards, bracketText) ? card.laterEffects : card.firstEffects;
  });
}
