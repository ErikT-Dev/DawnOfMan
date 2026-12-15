import type { CardTally } from "./CardTally.ts";
import { NO_CARD_TALLY } from "./NO_CARD_TALLY.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";

export function totalCardTally(played: ReadonlyArray<PlayedMatch>): CardTally {
  return played.reduce<CardTally>(
    (total, { match: { cardTally } }) => ({
      cardsTaken: total.cardsTaken + cardTally.cardsTaken,
      techsDiscovered: total.techsDiscovered + cardTally.techsDiscovered,
      cardsCompleted: total.cardsCompleted + cardTally.cardsCompleted,
      agesMastered: total.agesMastered + cardTally.agesMastered,
      highestAge: Math.max(total.highestAge, cardTally.highestAge),
    }),
    NO_CARD_TALLY,
  );
}
