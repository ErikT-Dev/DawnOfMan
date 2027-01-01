import type { ActionTally } from "./ActionTally.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";
import { totalTally } from "./totalTally.ts";

const UNLOCKED_TALLY_NAMES: ReadonlyArray<keyof ActionTally> = ["attacks", "escapes", "trades"];

const PLAYED_TALLY_TEXTS: ReadonlyArray<readonly [keyof ActionTally, string]> = [
  ["settlementsBuilt", "the simulated matches built no settlement"],
  ["traditionsAdopted", "the simulated matches adopted no tradition"],
  ["healthPaidForFood", "the simulated matches paid no Health for missing Food"],
  ["ordersChanged", "no player of the simulated matches changed the order of their tribe"],
  ["playersLeft", "no player left a simulated match"],
  ["closeVotesRunOut", "no close vote of the simulated matches ran out of time"],
  ["matchesClosed", "no simulated match was closed"],
  ["matchesContinued", "no closed simulated match was continued"],
  ["playersLeftWhileClosed", "no player left a closed simulated match"],
];

export function tallyShortfalls(played: ReadonlyArray<PlayedMatch>): ReadonlyArray<string> {
  const unlocked = totalTally(
    played.filter(({ options }) => options.start === "everything_unlocked"),
  );
  const all = totalTally(played);
  return [
    ...UNLOCKED_TALLY_NAMES.filter((name) => unlocked[name] === 0).map(
      (name) => `the simulated matches with every part unlocked made no ${name}`,
    ),
    ...PLAYED_TALLY_TEXTS.filter(([name]) => all[name] === 0).map(([, text]) => text),
  ];
}
