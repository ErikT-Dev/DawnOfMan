import type { ActionTally } from "./ActionTally.ts";
import { NO_ACTION_TALLY } from "./NO_ACTION_TALLY.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";

export function totalTally(played: ReadonlyArray<PlayedMatch>): ActionTally {
  return played.reduce<ActionTally>(
    (total, { match }) => ({
      attacks: total.attacks + match.tally.attacks,
      escapes: total.escapes + match.tally.escapes,
      trades: total.trades + match.tally.trades,
      settlementsBuilt: total.settlementsBuilt + match.tally.settlementsBuilt,
      traditionsAdopted: total.traditionsAdopted + match.tally.traditionsAdopted,
      healthPaidForFood: total.healthPaidForFood + match.tally.healthPaidForFood,
      ordersChanged: total.ordersChanged + match.tally.ordersChanged,
      playersLeft: total.playersLeft + match.tally.playersLeft,
      closeVotesCalled: total.closeVotesCalled + match.tally.closeVotesCalled,
      closeVotesRunOut: total.closeVotesRunOut + match.tally.closeVotesRunOut,
      matchesClosed: total.matchesClosed + match.tally.matchesClosed,
      matchesContinued: total.matchesContinued + match.tally.matchesContinued,
      playersLeftWhileClosed: total.playersLeftWhileClosed + match.tally.playersLeftWhileClosed,
    }),
    NO_ACTION_TALLY,
  );
}
