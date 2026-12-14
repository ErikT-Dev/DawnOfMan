import type { CombatTally } from "./CombatTally.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";

export function totalTally(played: ReadonlyArray<PlayedMatch>): CombatTally {
  return played.reduce<CombatTally>(
    (total, { match }) => ({
      attacks: total.attacks + match.tally.attacks,
      escapes: total.escapes + match.tally.escapes,
      trades: total.trades + match.tally.trades,
    }),
    { attacks: 0, escapes: 0, trades: 0 },
  );
}
