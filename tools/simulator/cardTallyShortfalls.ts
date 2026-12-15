import type { CardTally } from "./CardTally.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";
import { totalCardTally } from "./totalCardTally.ts";

const COUNTED: ReadonlyArray<{ readonly name: keyof CardTally; readonly lack: string }> = [
  { name: "cardsTaken", lack: "took no discovery cards" },
  { name: "techsDiscovered", lack: "discovered no techs" },
  { name: "cardsCompleted", lack: "completed no cards" },
  { name: "agesMastered", lack: "mastered no ages" },
];

export function cardTallyShortfalls(played: ReadonlyArray<PlayedMatch>): ReadonlyArray<string> {
  const total = totalCardTally(played);
  return COUNTED.filter(({ name }) => total[name] === 0).map(
    ({ lack }) => `the simulated matches ${lack}`,
  );
}
