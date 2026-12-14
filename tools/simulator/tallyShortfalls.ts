import type { CombatTally } from "./CombatTally.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";
import { totalTally } from "./totalTally.ts";

const TALLY_NAMES: ReadonlyArray<keyof CombatTally> = ["attacks", "escapes", "trades"];

export function tallyShortfalls(played: ReadonlyArray<PlayedMatch>): ReadonlyArray<string> {
  const unlocked = played.filter(({ options }) => options.start === "everything_unlocked");
  const total = totalTally(unlocked);
  return TALLY_NAMES.filter((name) => total[name] === 0).map(
    (name) => `the simulated matches with every part unlocked made no ${name}`,
  );
}
