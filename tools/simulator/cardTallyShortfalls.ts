import type { CardTally } from "./CardTally.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";
import { totalCardTally } from "./totalCardTally.ts";

const LOWEST_HIGHEST_AGE = 2;

const COUNTED: ReadonlyArray<{ readonly name: keyof CardTally; readonly lack: string }> = [
  { name: "cardsTaken", lack: "took no discovery cards" },
  { name: "techsDiscovered", lack: "discovered no techs" },
  { name: "cardsCompleted", lack: "completed no cards" },
  { name: "agesMastered", lack: "mastered no ages" },
  { name: "partsUnlockedByAges", lack: "unlocked no part by mastering an age" },
  { name: "decksIntoPlay", lack: "brought no next deck into play" },
  { name: "agesSkipped", lack: "skipped no age" },
];

function highestAgeShortfall(total: CardTally): ReadonlyArray<string> {
  return total.highestAge < LOWEST_HIGHEST_AGE
    ? [
        `no tribe in the simulated matches moved into age ${String(LOWEST_HIGHEST_AGE)} or later; the highest was ${String(total.highestAge)}`,
      ]
    : [];
}

export function cardTallyShortfalls(played: ReadonlyArray<PlayedMatch>): ReadonlyArray<string> {
  const total = totalCardTally(played);
  return [
    ...COUNTED.filter(({ name }) => total[name] === 0).map(
      ({ lack }) => `the simulated matches ${lack}`,
    ),
    ...highestAgeShortfall(total),
  ];
}
