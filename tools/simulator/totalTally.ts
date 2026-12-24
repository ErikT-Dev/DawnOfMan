import type { ActionTally } from "./ActionTally.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";

export function totalTally(played: ReadonlyArray<PlayedMatch>): ActionTally {
  return played.reduce<ActionTally>(
    (total, { match }) => ({
      attacks: total.attacks + match.tally.attacks,
      escapes: total.escapes + match.tally.escapes,
      trades: total.trades + match.tally.trades,
      settlementsBuilt: total.settlementsBuilt + match.tally.settlementsBuilt,
      traditionsAdopted: total.traditionsAdopted + match.tally.traditionsAdopted,
      playersLeft: total.playersLeft + match.tally.playersLeft,
    }),
    {
      attacks: 0,
      escapes: 0,
      trades: 0,
      settlementsBuilt: 0,
      traditionsAdopted: 0,
      playersLeft: 0,
    },
  );
}
