import type { PlayedMatch } from "./PlayedMatch.ts";

export function timeTallyShortfalls(played: ReadonlyArray<PlayedMatch>): ReadonlyArray<string> {
  const turnTimeOuts = played.reduce((sum, { match }) => sum + match.timeTally.turnTimeOuts, 0);
  const choiceTimeOuts = played.reduce((sum, { match }) => sum + match.timeTally.choiceTimeOuts, 0);
  return [
    ...(turnTimeOuts === 0 ? ["the simulated matches let no turn run out of time"] : []),
    ...(choiceTimeOuts === 0 ? ["the simulated matches let no choice run out of time"] : []),
  ];
}
